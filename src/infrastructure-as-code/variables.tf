# Backend authentication is configured before Terraform input variables are read.
# Supply TF_HTTP_USERNAME (GitLab username) and TF_HTTP_PASSWORD (GitLab state token)
# with Terraform State Create, Read and Lock permissions; see backend.tf for endpoints.
variable "pages_project_name" {
  description = "Name of the Pages project for frontend uploads."
  type        = string
  default     = "sunny-spells"
  nullable    = false

  validation {
    condition     = can(regex("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", var.pages_project_name)) && length(var.pages_project_name) <= 58
    error_message = "pages_project_name must be a lowercase DNS label of at most 58 characters."
  }
}

variable "pages_production_branch" {
  description = "Branch label used for production frontend uploads."
  type        = string
  default     = "main"
  nullable    = false

  validation {
    condition     = length(trimspace(var.pages_production_branch)) > 0 && var.pages_production_branch == trimspace(var.pages_production_branch) && !startswith(var.pages_production_branch, "-")
    error_message = "pages_production_branch must be nonempty, without surrounding whitespace or a leading dash."
  }
}

variable "api_origin" {
  description = "Exact production Worker origin, for example https://your-worker.your-account.workers.dev. No path or trailing slash. This is public configuration."
  type        = string
  nullable    = false

  validation {
    condition     = can(regex("^https://[a-z0-9]([a-z0-9-]*[a-z0-9])?\\.[a-z0-9]([a-z0-9-]*[a-z0-9])?\\.workers\\.dev$", var.api_origin))
    error_message = "api_origin must be an HTTPS <worker>.<account>.workers.dev origin without a path, trailing slash, query, or credentials."
  }
}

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

# Supply credentials through environment variables. Sensitive values may be stored in state and plan files.
variable "cloudflare_api_token" {
  description = "Cloudflare deployment token with Pages Edit, Workers Scripts Edit, and Workers R2 Storage Edit for the target account."
  type        = string
  sensitive   = true
  nullable    = false

  validation {
    condition     = length(trimspace(var.cloudflare_api_token)) > 0
    error_message = "Supply the Cloudflare deployment token through TF_VAR_cloudflare_api_token; it must not be empty."
  }
}

variable "r2_access_key_id" {
  description = "R2 access key ID used by the API Worker to sign object downloads."
  type        = string
  sensitive   = true
  nullable    = false

  validation {
    condition     = length(trimspace(var.r2_access_key_id)) > 0 && var.r2_access_key_id == trimspace(var.r2_access_key_id)
    error_message = "r2_access_key_id is required and must have no surrounding whitespace."
  }
}

variable "r2_secret_access_key" {
  description = "R2 secret access key paired with the download-signing access key ID."
  type        = string
  sensitive   = true
  nullable    = false

  validation {
    condition     = length(trimspace(var.r2_secret_access_key)) > 0 && var.r2_secret_access_key == trimspace(var.r2_secret_access_key)
    error_message = "r2_secret_access_key is required and must have no surrounding whitespace."
  }
}
