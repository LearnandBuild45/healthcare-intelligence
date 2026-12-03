package com.learnandbuild.healthcare.api;

import java.time.Instant;

public record ApiHealthResponse(String status, String service, Instant timestamp) {
}
