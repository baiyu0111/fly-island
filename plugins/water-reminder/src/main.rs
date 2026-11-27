use std::time::{Duration, Instant};

use fly_island_plugin_sdk::{empty, json, notification, run, Value};

const DISPLAY_TIME: Duration = Duration::from_secs(5);

fn phrases(text: &str) -> Vec<String> {
    text.lines()
        .map(str::trim)
        .filter(|line| !line.is_empty())
        .take(20)
        .map(|line| line.chars().filter(|character| !character.is_control()).take(160).collect())
        .filter(|line: &String| !line.is_empty())
        .collect()
}

struct Reminder {
    messages: Vec<String>,
    interval: Duration,
    due: Instant,
    current: Option<Value>,
    sequence: u64,
}

impl Reminder {
    fn new(settings: &Value, now: Instant) -> Self {
        let minutes = settings["interval-minutes"].as_str().and_then(|text| text.parse::<u64>().ok())
            .filter(|minutes| (1..=1440).contains(minutes)).unwrap_or(45);
        let interval = Duration::from_secs(minutes * 60);
        let mut messages = phrases(settings["messages"].as_str().unwrap_or_default());
        if messages.is_empty() { messages = default_phrases(); }
        Self { messages, interval, due: now + interval, current: None, sequence: 0 }
    }

    fn tick(&mut self, now: Instant, random: u32) -> Value {
        if now >= self.due {
            self.sequence += 1;
            let text = &self.messages[random as usize % self.messages.len()];
            self.current = Some(notification(&self.sequence.to_string(), "water-reminder",
                "Water Reminder", "bell", "", text, None));
            self.due = now + self.interval;
        } else if self.due.saturating_duration_since(now) <= self.interval - DISPLAY_TIME {
            self.current = None;
        }
        match &self.current {
            Some(notice) => json!({ "notifications": [notice] }),
            None => empty(),
        }
    }
}

fn default_phrases() -> Vec<String> {
    let manifest = include_str!("../fly-island-plugin.json").parse::<Value>().unwrap_or_default();
    let setting = manifest["settings"].as_array()
        .and_then(|settings| settings.iter().find(|setting| setting["key"] == "messages"));
    phrases(setting.and_then(|setting| setting["default"].as_str()).unwrap_or("喝口水吧。"))
}

fn main() -> Result<(), String> {
    let mut reminder = None;
    run(Duration::from_secs(1), |settings| {
        let now = Instant::now();
        let state = reminder.get_or_insert_with(|| Reminder::new(settings, now));
        let mut random = [0; 4];
        if now >= state.due {
            getrandom::getrandom(&mut random).map_err(|error| error.to_string())?;
        }
        Ok(state.tick(now, u32::from_le_bytes(random)))
    }, |_, _| Err("No reminder action is defined".into()))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn uses_five_defaults_and_caps_custom_phrases() {
        assert_eq!(default_phrases().len(), 5);
        assert_eq!(phrases(&"custom\n".repeat(21)).len(), 20);
    }

    #[test]
    fn publishes_at_the_configured_interval_and_clears_after_five_seconds() {
        let start = Instant::now();
        let settings = json!({ "interval-minutes": "1", "messages": "first\nsecond" });
        let mut reminder = Reminder::new(&settings, start);
        assert_eq!(reminder.tick(start, 0), empty());
        let first = start + Duration::from_secs(60);
        assert_eq!(reminder.tick(first, 1)["notifications"][0]["body"], "second");
        assert_eq!(reminder.tick(first + Duration::from_secs(4), 0)["notifications"][0]["body"], "second");
        assert_eq!(reminder.tick(first + DISPLAY_TIME, 0), empty());
        assert_eq!(reminder.tick(first + Duration::from_secs(60), 0)["notifications"][0]["body"], "first");
    }
}
