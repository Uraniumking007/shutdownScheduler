use crate::shutdown;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct ShutdownSchedule {
    pub hours: u32,
    pub minutes: u32,
    pub seconds: u32,
}

/// Schedule a shutdown after the specified time
#[tauri::command]
pub fn schedule_shutdown(hours: u32, minutes: u32, seconds: u32) -> Result<String, String> {
    // Validate input - at least one unit must be positive
    if hours == 0 && minutes == 0 && seconds == 0 {
        return Err("Please specify a time duration greater than zero".to_string());
    }

    // Calculate total seconds
    let total_seconds = (hours * 3600) + (minutes * 60) + seconds;

    // Validate maximum (Windows shutdown.exe max is 315360000 seconds = 10 years)
    if total_seconds > 315_360_000 {
        return Err("Duration exceeds maximum allowed (10 years)".to_string());
    }

    // Schedule the shutdown
    shutdown::schedule_shutdown(total_seconds)?;

    // Format the result message
    let time_parts = vec![
        if hours > 0 { format!("{} hour{}", hours, if hours > 1 { "s" } else { "" }) } else { String::new() },
        if minutes > 0 { format!("{} minute{}", minutes, if minutes > 1 { "s" } else { "" }) } else { String::new() },
        if seconds > 0 { format!("{} second{}", seconds, if seconds > 1 { "s" } else { "" }) } else { String::new() },
    ]
    .into_iter()
    .filter(|s| !s.is_empty())
    .collect::<Vec<_>>();

    let time_description = if time_parts.len() == 1 {
        time_parts.join("")
    } else if time_parts.len() == 2 {
        time_parts.join(" and ")
    } else {
        time_parts.join(", ")
    };

    Ok(format!(
        "Shutdown scheduled in {} ({} seconds)",
        time_description,
        total_seconds
    ))
}

/// Cancel a scheduled shutdown
#[tauri::command]
pub fn cancel_shutdown() -> Result<String, String> {
    shutdown::cancel_shutdown()?;
    Ok("Shutdown cancelled".to_string())
}

/// Check if a shutdown is currently scheduled
#[tauri::command]
pub fn is_shutdown_scheduled() -> Result<bool, String> {
    shutdown::is_shutdown_scheduled()
}
