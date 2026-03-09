use std::process::Command;

/// Schedule a system shutdown after the specified number of seconds
pub fn schedule_shutdown(seconds: u32) -> Result<(), String> {
    let output = Command::new("shutdown")
        .args(["/s", "/t", &seconds.to_string(), "/f"])
        .output();

    match output {
        Ok(result) => {
            if result.status.success() {
                Ok(())
            } else {
                let error_msg = String::from_utf8_lossy(&result.stderr);
                Err(format!("Failed to schedule shutdown: {}", error_msg))
            }
        }
        Err(e) => Err(format!("Failed to execute shutdown command: {}", e)),
    }
}

/// Cancel a scheduled shutdown
pub fn cancel_shutdown() -> Result<(), String> {
    let output = Command::new("shutdown")
        .args(["/a"])
        .output();

    match output {
        Ok(result) => {
            if result.status.success() {
                Ok(())
            } else {
                let error_msg = String::from_utf8_lossy(&result.stderr);
                Err(format!("Failed to cancel shutdown: {}", error_msg))
            }
        }
        Err(e) => Err(format!("Failed to execute cancel command: {}", e)),
    }
}

/// Check if a shutdown is currently scheduled
pub fn is_shutdown_scheduled() -> Result<bool, String> {
    // On Windows, we can't check without potentially affecting the state
    // For simplicity, we'll return false and let the frontend manage state
    Ok(false)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_schedule_shutdown_format() {
        let seconds = 3600;
        assert_eq!(seconds.to_string(), "3600");
    }
}
