variable "weather_cache_worker_name" {
  description = "Name of the scheduled Worker."
  type        = string
  default     = "sunny-spells-weather-cache"
  nullable    = false

  validation {
    condition     = can(regex("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", var.weather_cache_worker_name)) && length(var.weather_cache_worker_name) <= 63
    error_message = "weather_cache_worker_name must be a lowercase DNS label of at most 63 characters."
  }
}

variable "weather_cache_local_hour" {
  description = "Daily run hour in Europe/London; UTC cron triggers are derived automatically."
  type        = number
  default     = 7
  nullable    = false

  validation {
    condition     = var.weather_cache_local_hour == floor(var.weather_cache_local_hour) && var.weather_cache_local_hour >= 2 && var.weather_cache_local_hour <= 23
    error_message = "weather_cache_local_hour must be an integer from 2 to 23 to avoid the UK clock-change hour."
  }
}

variable "worker_compatibility_date" {
  description = "Compatibility date for both Workers."
  type        = string
  default     = "2026-09-03"
  nullable    = false

  validation {
    condition     = can(formatdate("YYYY-MM-DD", "${var.worker_compatibility_date}T00:00:00Z"))
    error_message = "worker_compatibility_date must be a valid YYYY-MM-DD date."
  }
}
