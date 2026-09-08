terraform {
  required_version = ">= 1.6.0, < 2.0.0"

  required_providers {
    restful = {
      source  = "magodo/restful"
      version = "0.25.2"
    }
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "4.52.7"
    }
  }
}
