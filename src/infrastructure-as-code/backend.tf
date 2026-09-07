terraform {
  # GitLab project/state endpoints and credentials come from TF_HTTP_* variables.
  backend "http" {
    lock_method    = "POST"
    unlock_method  = "DELETE"
    retry_wait_min = 5
  }
}
