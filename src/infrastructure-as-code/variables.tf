variable "pages_project_name" {
  description = "Name of the Pages project for frontend uploads."
  type        = string
  default     = "sunny-spells"
  nullable    = false
}

variable "pages_production_branch" {
  description = "Branch label used for production frontend uploads."
  type        = string
  default     = "main"
  nullable    = false
}

variable "api_origin" {
  description = "Production Worker origin, for example https://your-worker.your-account.workers.dev. No path or trailing slash. This is public configuration."
  type        = string
  nullable    = false
}

variable "cloudflare_account_id" {
  description = "The Cloudflare account for the Sunny Spells infrastructure."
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
}

variable "weather_cache_worker_name" {
  description = "Name of the scheduled Worker."
  type        = string
  default     = "sunny-spells-weather-cache"
  nullable    = false
}

variable "worker_compatibility_date" {
  description = "Compatibility date for both Workers."
  type        = string
  default     = "2026-09-03"
  nullable    = false
}

variable "cloudflare_api_token" {
  description = "Cloudflare deployment token"
  type        = string
  sensitive   = true
  nullable    = false
}

variable "r2_access_key_id" {
  description = "R2 access key ID used by the API Worker to sign object downloads."
  type        = string
  sensitive   = true
  nullable    = false
}

variable "r2_secret_access_key" {
  description = "R2 secret access key paired with the download-signing access key ID."
  type        = string
  sensitive   = true
  nullable    = false
}
