# Supply credentials through environment variables. Sensitive values may be stored in state and plan files.
variable "cloudflare_api_token" {
  description = "Deployment API token for additional infrastructure settings."
  type        = string
  sensitive   = true
  nullable    = false

  validation {
    condition     = length(trimspace(var.cloudflare_api_token)) > 0
    error_message = "cloudflare_api_token must not be empty."
  }
}

variable "r2_access_key_id" {
  description = "Access key ID for object storage."
  type        = string
  sensitive   = true
  nullable    = false

  validation {
    condition     = length(trimspace(var.r2_access_key_id)) > 0 && var.r2_access_key_id == trimspace(var.r2_access_key_id)
    error_message = "r2_access_key_id is required and must have no surrounding whitespace."
  }
}

variable "r2_secret_access_key" {
  description = "Secret access key paired with the object storage access key ID."
  type        = string
  sensitive   = true
  nullable    = false

  validation {
    condition     = length(trimspace(var.r2_secret_access_key)) > 0 && var.r2_secret_access_key == trimspace(var.r2_secret_access_key)
    error_message = "r2_secret_access_key is required and must have no surrounding whitespace."
  }
}
