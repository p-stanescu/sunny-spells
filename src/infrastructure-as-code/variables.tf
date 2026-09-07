variable "cloudflare_account_id" {
  description = "The Cloudflare account that owns the Sunny Spells infrastructure."
  type        = string

  validation {
    condition     = can(regex("^[0-9a-f]{32}$", var.cloudflare_account_id))
    error_message = "cloudflare_account_id must be a 32-character lowercase hexadecimal Cloudflare account ID."
  }
}

variable "weather_data_bucket_name" {
  description = "The name of the private R2 bucket containing generated weather data."
  type        = string
  default     = "sunny-spells-weather-data"

  validation {
    condition     = can(regex("^[a-z0-9][a-z0-9-]*[a-z0-9]$", var.weather_data_bucket_name))
    error_message = "weather_data_bucket_name must contain lowercase letters, numbers, or hyphens and start and end with a letter or number."
  }
}
