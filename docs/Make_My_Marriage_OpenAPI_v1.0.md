# Make My Marriage — OpenAPI Specification v1.0

This is the original OpenAPI 3.1 JSON contract rendered in Markdown for repository documentation. The fenced JSON content retains the original contract without changes. Use the companion `Make_My_Marriage_OpenAPI_v1.0.json` for OpenAPI tooling, validation and code generation.

```json
{
  "openapi": "3.1.0",
  "info": {
    "title": "Make My Marriage REST API",
    "version": "1.0.0",
    "description": "Proposed API contract for approved MVP and MongoDB schema v1.0. Read design guide for transactional rules. All regular responses are JSON envelopes; redirects and 204 are exceptions. Not an implemented or deployed service."
  },
  "servers": [
    {
      "url": "/api/v1",
      "description": "Same-origin frontend proxy"
    },
    {
      "url": "http://localhost:4000/api/v1",
      "description": "Local development"
    }
  ],
  "tags": [
    {
      "name": "Infrastructure"
    },
    {
      "name": "Authentication"
    },
    {
      "name": "Wedding setup & settings"
    },
    {
      "name": "Organizers"
    },
    {
      "name": "Dashboard"
    },
    {
      "name": "Events"
    },
    {
      "name": "Tasks"
    },
    {
      "name": "Guests & RSVP"
    },
    {
      "name": "Digital invitations"
    },
    {
      "name": "Expenses"
    },
    {
      "name": "Vendors"
    },
    {
      "name": "Wedding website"
    },
    {
      "name": "Livestream"
    },
    {
      "name": "Photos & QR"
    },
    {
      "name": "Guest photo uploads"
    }
  ],
  "paths": {
    "/health": {
      "get": {
        "operationId": "health",
        "tags": [
          "Infrastructure"
        ],
        "summary": "Health",
        "description": "Liveness only; no infrastructure secrets or dependency diagnostics.",
        "security": [],
        "x-access": "P",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Health"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/auth/google": {
      "get": {
        "operationId": "startGoogleLogin",
        "tags": [
          "Authentication"
        ],
        "summary": "Start google login",
        "description": "Begin Google authorization-code flow with state, nonce and PKCE. Fixed callback and frontend return paths only.",
        "security": [],
        "x-access": "P",
        "responses": {
          "302": {
            "description": "Redirect",
            "headers": {
              "Location": {
                "required": true,
                "schema": {
                  "type": "string"
                },
                "description": "Trusted fixed OAuth/return route."
              },
              "Set-Cookie": {
                "schema": {
                  "type": "string"
                },
                "description": "Secure HttpOnly state/session cookie where applicable."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/auth/google/callback": {
      "get": {
        "operationId": "googleCallback",
        "tags": [
          "Authentication"
        ],
        "summary": "Google callback",
        "description": "Validate state/code or provider denial, verify ID token, upsert by sub, rotate session cookie; redirect to fixed frontend onboarding/dashboard or safe login error. No token in URL.",
        "security": [],
        "x-access": "P",
        "parameters": [
          {
            "name": "code",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 4096
            }
          },
          {
            "name": "state",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 512
            }
          },
          {
            "name": "error",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 256
            }
          }
        ],
        "responses": {
          "302": {
            "description": "Redirect",
            "headers": {
              "Location": {
                "required": true,
                "schema": {
                  "type": "string"
                },
                "description": "Trusted fixed OAuth/return route."
              },
              "Set-Cookie": {
                "schema": {
                  "type": "string"
                },
                "description": "Secure HttpOnly state/session cookie where applicable."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/auth/session": {
      "get": {
        "operationId": "getSession",
        "tags": [
          "Authentication"
        ],
        "summary": "Get session",
        "description": "Return current user, nullable live membership and session-bound CSRF token; no raw session value.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "S",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Session"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/auth/logout": {
      "post": {
        "operationId": "logout",
        "tags": [
          "Authentication"
        ],
        "summary": "Logout",
        "description": "Delete/revoke authenticated session and clear cookie; an expired session is already invalid and returns 401.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "S",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "Set-Cookie": {
                "schema": {
                  "type": "string"
                },
                "description": "Expire the session cookie."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding": {
      "post": {
        "operationId": "createWedding",
        "tags": [
          "Wedding setup & settings"
        ],
        "summary": "Create wedding",
        "description": "Create wedding and ADMIN membership atomically; existing membership returns 409.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "S",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/WeddingCreated"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WeddingCreate"
              }
            }
          }
        }
      },
      "get": {
        "operationId": "getWedding",
        "tags": [
          "Wedding setup & settings"
        ],
        "summary": "Get wedding",
        "description": "Current wedding only.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Wedding"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "patch": {
        "operationId": "updateWedding",
        "tags": [
          "Wedding setup & settings"
        ],
        "summary": "Update wedding",
        "description": "Edit approved wedding fields; coverPhotoId must point to own READY COVER, or null. Description serves as welcome message.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Wedding"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WeddingPatch"
              }
            }
          }
        }
      }
    },
    "/wedding/organizers": {
      "get": {
        "operationId": "listOrganizers",
        "tags": [
          "Organizers"
        ],
        "summary": "List organizers",
        "description": "Current roster for task assignment; all managers may read.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/Organizer"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/organizers/{membershipId}": {
      "patch": {
        "operationId": "changeOrganizerRole",
        "tags": [
          "Organizers"
        ],
        "summary": "Change organizer role",
        "description": "Promote/demote with transaction guard; last admin cannot be removed/demoted.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "A",
        "parameters": [
          {
            "name": "membershipId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Organizer"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/RoleChange"
              }
            }
          }
        }
      },
      "delete": {
        "operationId": "removeOrganizer",
        "tags": [
          "Organizers"
        ],
        "summary": "Remove organizer",
        "description": "Remove membership, unassign tasks and revoke outstanding invites from removed admin; preserve user and historical data.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "A",
        "parameters": [
          {
            "name": "membershipId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/organizer-invitations": {
      "post": {
        "operationId": "createOrganizerInvitation",
        "tags": [
          "Organizers"
        ],
        "summary": "Create organizer invitation",
        "description": "Create one-use manager link; raw join URL returned only at creation, optional email address is delivery-only.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "A",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/OrganizerInviteCreated"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/OrganizerInviteCreate"
              }
            }
          }
        }
      },
      "get": {
        "operationId": "listOrganizerInvitations",
        "tags": [
          "Organizers"
        ],
        "summary": "List organizer invitations",
        "description": "Derived invitation status; no raw token returned.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "A",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/OrganizerInvite"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/organizer-invitations/{invitationId}": {
      "delete": {
        "operationId": "revokeOrganizerInvitation",
        "tags": [
          "Organizers"
        ],
        "summary": "Revoke organizer invitation",
        "description": "Revoke a pending link; does not remove membership if already consumed.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "A",
        "parameters": [
          {
            "name": "invitationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/organizer-invitations/accept": {
      "post": {
        "operationId": "acceptOrganizerInvitation",
        "tags": [
          "Organizers"
        ],
        "summary": "Accept organizer invitation",
        "description": "Validate link, expiry, issuer and existing membership; atomically consume token and create membership. No matching-email requirement.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "S",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/MembershipSummary"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/OrganizerInviteAccept"
              }
            }
          }
        }
      }
    },
    "/wedding/organizer-invitations/{invitationId}/email": {
      "post": {
        "operationId": "emailOrganizerInvitation",
        "tags": [
          "Organizers"
        ],
        "summary": "Email organizer invitation",
        "description": "Admin supplies original token from newly issued link; verify digest, pending status and delivery email. Manual single-recipient batch. Same key replay returns existing batch (200/202).",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "A",
        "parameters": [
          {
            "name": "invitationId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          },
          {
            "name": "Idempotency-Key",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[A-Za-z0-9_-]{16,128}$"
            },
            "description": "Reuse for identical attempt; never reuse for changed payload."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/EmailBatch"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/EmailBatch"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "202": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/EmailBatch"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "502": {
            "description": "Provider failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/OrganizerInviteEmail"
              }
            }
          }
        }
      }
    },
    "/wedding/dashboard": {
      "get": {
        "operationId": "getDashboard",
        "tags": [
          "Dashboard"
        ],
        "summary": "Get dashboard",
        "description": "Aggregate live data scoped to wedding, signed daysUntilWedding; counts use all RSVP records, invited counts only nonempty eventIds. Top five upcoming entries.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Dashboard"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/events": {
      "get": {
        "operationId": "listEvents",
        "tags": [
          "Events"
        ],
        "summary": "List events",
        "description": "Current wedding only. Stable sort and bounded cursor; see guide.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          },
          {
            "name": "type",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "enum": [
                "ENGAGEMENT",
                "ROKA",
                "MEHENDI",
                "HALDI",
                "SANGEET",
                "COCKTAIL",
                "WEDDING",
                "RECEPTION",
                "CUSTOM"
              ]
            }
          },
          {
            "name": "from",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "format": "date-time"
            }
          },
          {
            "name": "to",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "format": "date-time"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/Event"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "post": {
        "operationId": "createEvent",
        "tags": [
          "Events"
        ],
        "summary": "Create event",
        "description": "Create predefined/custom event; endAt later than startAt.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Event"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EventCreate"
              }
            }
          }
        }
      }
    },
    "/wedding/events/{eventId}": {
      "get": {
        "operationId": "getEvent",
        "tags": [
          "Events"
        ],
        "summary": "Get event",
        "description": "Current wedding resource.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Event"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "patch": {
        "operationId": "updateEvent",
        "tags": [
          "Events"
        ],
        "summary": "Update event",
        "description": "Validate date/time; allow overlaps.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Event"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EventPatch"
              }
            }
          }
        }
      },
      "delete": {
        "operationId": "deleteEvent",
        "tags": [
          "Events"
        ],
        "summary": "Delete event",
        "description": "Unlink guest/vendor event IDs, task/expense references; clear livestream if associated.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "eventId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/tasks": {
      "get": {
        "operationId": "listTasks",
        "tags": [
          "Tasks"
        ],
        "summary": "List tasks",
        "description": "Current wedding only. Stable sort and bounded cursor; see guide.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          },
          {
            "name": "status",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "enum": [
                "TODO",
                "IN_PROGRESS",
                "COMPLETED"
              ]
            }
          },
          {
            "name": "priority",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "enum": [
                "LOW",
                "MEDIUM",
                "HIGH"
              ]
            }
          },
          {
            "name": "assignedMembershipId",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "eventId",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "dueBefore",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "format": "date"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/Task"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "post": {
        "operationId": "createTask",
        "tags": [
          "Tasks"
        ],
        "summary": "Create task",
        "description": "Create task; default TODO and MEDIUM. Same-wedding assignee/event.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Task"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskCreate"
              }
            }
          }
        }
      }
    },
    "/wedding/tasks/{taskId}": {
      "get": {
        "operationId": "getTask",
        "tags": [
          "Tasks"
        ],
        "summary": "Get task",
        "description": "Current wedding resource.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "taskId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Task"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "patch": {
        "operationId": "updateTask",
        "tags": [
          "Tasks"
        ],
        "summary": "Update task",
        "description": "Edit task; may reopen. Null clears optional link.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "taskId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Task"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskPatch"
              }
            }
          }
        }
      },
      "delete": {
        "operationId": "deleteTask",
        "tags": [
          "Tasks"
        ],
        "summary": "Delete task",
        "description": "Delete task only.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "taskId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/guests": {
      "get": {
        "operationId": "listGuests",
        "tags": [
          "Guests & RSVP"
        ],
        "summary": "List guests",
        "description": "Current wedding only. Stable sort and bounded cursor; see guide.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          },
          {
            "name": "q",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "minLength": 1,
              "maxLength": 100
            }
          },
          {
            "name": "rsvpStatus",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "enum": [
                "PENDING",
                "ATTENDING",
                "NOT_ATTENDING"
              ]
            }
          },
          {
            "name": "eventId",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/Guest"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "post": {
        "operationId": "createGuest",
        "tags": [
          "Guests & RSVP"
        ],
        "summary": "Create guest",
        "description": "Primary invitee; generate a random invitation; RSVP initially PENDING, default eventIds empty.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Guest"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GuestCreate"
              }
            }
          }
        }
      }
    },
    "/wedding/guests/{guestId}": {
      "get": {
        "operationId": "getGuest",
        "tags": [
          "Guests & RSVP"
        ],
        "summary": "Get guest",
        "description": "Current wedding resource.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "guestId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Guest"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "patch": {
        "operationId": "updateGuest",
        "tags": [
          "Guests & RSVP"
        ],
        "summary": "Update guest",
        "description": "Validate eventIds and allowedCount; cannot reduce below confirmed attendance. RSVP updated via dedicated subresource.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "guestId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Guest"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GuestPatch"
              }
            }
          }
        }
      },
      "delete": {
        "operationId": "deleteGuest",
        "tags": [
          "Guests & RSVP"
        ],
        "summary": "Delete guest",
        "description": "Invalidate personalized link, remove embedded RSVP; preserve email batch metadata.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "guestId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/guests/{guestId}/rsvp": {
      "put": {
        "operationId": "setOrganizerRsvp",
        "tags": [
          "Guests & RSVP"
        ],
        "summary": "Set organizer rsvp",
        "description": "Organizer records overall RSVP manually; pending resets count and respondedAt. Capacity and event rules as public RSVP.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "guestId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Rsvp"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/OrganizerRsvpWrite"
              }
            }
          }
        }
      }
    },
    "/wedding/guests/{guestId}/invitation": {
      "get": {
        "operationId": "getGuestInvitationLink",
        "tags": [
          "Digital invitations"
        ],
        "summary": "Get guest invitation link",
        "description": "Return only own guest link/WhatsApp text and derived latest email submission result. canSend false if no assigned events.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "guestId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/ShareInvitation"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/public/invitation": {
      "get": {
        "operationId": "getPublicInvitation",
        "tags": [
          "Digital invitations"
        ],
        "summary": "Get public invitation",
        "description": "Token selects exactly one guest and assigned events. No guest contact data or other guest information.",
        "security": [
          {
            "invitationToken": []
          }
        ],
        "x-access": "I",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/PublicInvitation"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/public/invitation/rsvp": {
      "put": {
        "operationId": "submitGuestRsvp",
        "tags": [
          "Guests & RSVP"
        ],
        "summary": "Submit guest rsvp",
        "description": "One overall RSVP; no PENDING from guest; capacity and nonempty eventIds checked atomically. Last valid response wins.",
        "security": [
          {
            "invitationToken": []
          }
        ],
        "x-access": "I",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Rsvp"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GuestRsvpWrite"
              }
            }
          }
        }
      }
    },
    "/wedding/invitation-email/batches": {
      "post": {
        "operationId": "sendGuestEmailBatch",
        "tags": [
          "Digital invitations"
        ],
        "summary": "Send guest email batch",
        "description": "Manual batch of up to 20 unique valid guest IDs. Reserve global quotas before Resend. Existing identical key returns 200, in-flight/unknown returns 202; no blind resend.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          },
          {
            "name": "Idempotency-Key",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[A-Za-z0-9_-]{16,128}$"
            },
            "description": "Reuse for identical attempt; never reuse for changed payload."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/EmailBatch"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/EmailBatch"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "202": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/EmailBatch"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "502": {
            "description": "Provider failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GuestEmailCreate"
              }
            }
          }
        }
      },
      "get": {
        "operationId": "listEmailBatches",
        "tags": [
          "Digital invitations"
        ],
        "summary": "List email batches",
        "description": "Wedding-owned guest batches only; organizer-invite batches visible only to ADMIN to preserve organizer management boundary.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/EmailBatch"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/invitation-email/batches/{batchId}": {
      "get": {
        "operationId": "getEmailBatch",
        "tags": [
          "Digital invitations"
        ],
        "summary": "Get email batch",
        "description": "Wedding batch status; ADMIN required for organizer-invite batches. ACCEPTED is not delivered.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "batchId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/EmailBatch"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/invitation-email/availability": {
      "get": {
        "operationId": "getEmailAvailability",
        "tags": [
          "Digital invitations"
        ],
        "summary": "Get email availability",
        "description": "Capped actionable guest capacity and reset hint; no exact global per-wedding usage or organizer allocation exposed.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/EmailAvailability"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/expenses": {
      "get": {
        "operationId": "listExpenses",
        "tags": [
          "Expenses"
        ],
        "summary": "List expenses",
        "description": "Current wedding only. Stable sort and bounded cursor; see guide.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          },
          {
            "name": "category",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "enum": [
                "VENUE",
                "CATERING",
                "PHOTOGRAPHY",
                "DECORATION",
                "CLOTHING",
                "JEWELRY",
                "ENTERTAINMENT",
                "TRAVEL",
                "GIFTS",
                "INVITATIONS",
                "MISCELLANEOUS"
              ]
            }
          },
          {
            "name": "eventId",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "vendorId",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "from",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "format": "date"
            }
          },
          {
            "name": "to",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "format": "date"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/Expense"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "post": {
        "operationId": "createExpense",
        "tags": [
          "Expenses"
        ],
        "summary": "Create expense",
        "description": "Positive integer paise; optional same-wedding event/vendor.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Expense"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ExpenseCreate"
              }
            }
          }
        }
      }
    },
    "/wedding/expenses/{expenseId}": {
      "get": {
        "operationId": "getExpense",
        "tags": [
          "Expenses"
        ],
        "summary": "Get expense",
        "description": "Current wedding resource.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "expenseId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Expense"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "patch": {
        "operationId": "updateExpense",
        "tags": [
          "Expenses"
        ],
        "summary": "Update expense",
        "description": "Edit actual spend; never auto-create from vendor agreed cost.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "expenseId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Expense"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ExpensePatch"
              }
            }
          }
        }
      },
      "delete": {
        "operationId": "deleteExpense",
        "tags": [
          "Expenses"
        ],
        "summary": "Delete expense",
        "description": "Delete expense only.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "expenseId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/expenses/summary": {
      "get": {
        "operationId": "getExpenseSummary",
        "tags": [
          "Expenses"
        ],
        "summary": "Get expense summary",
        "description": "Total actual expenses and category breakdown; same filter semantics as list.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "category",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "enum": [
                "VENUE",
                "CATERING",
                "PHOTOGRAPHY",
                "DECORATION",
                "CLOTHING",
                "JEWELRY",
                "ENTERTAINMENT",
                "TRAVEL",
                "GIFTS",
                "INVITATIONS",
                "MISCELLANEOUS"
              ]
            }
          },
          {
            "name": "eventId",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "vendorId",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "from",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "format": "date"
            }
          },
          {
            "name": "to",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "format": "date"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/ExpenseSummary"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/vendors": {
      "get": {
        "operationId": "listVendors",
        "tags": [
          "Vendors"
        ],
        "summary": "List vendors",
        "description": "Current wedding only. Stable sort and bounded cursor; see guide.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          },
          {
            "name": "category",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "enum": [
                "VENUE",
                "CATERING",
                "PHOTOGRAPHY",
                "DECORATION",
                "ENTERTAINMENT",
                "MAKEUP",
                "MISCELLANEOUS"
              ]
            }
          },
          {
            "name": "eventId",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "q",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "minLength": 1,
              "maxLength": 100
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/Vendor"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "post": {
        "operationId": "createVendor",
        "tags": [
          "Vendors"
        ],
        "summary": "Create vendor",
        "description": "Create selected/booked vendor; optional agreed cost, no payment system.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Vendor"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VendorCreate"
              }
            }
          }
        }
      }
    },
    "/wedding/vendors/{vendorId}": {
      "get": {
        "operationId": "getVendor",
        "tags": [
          "Vendors"
        ],
        "summary": "Get vendor",
        "description": "Current wedding resource.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "vendorId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Vendor"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "patch": {
        "operationId": "updateVendor",
        "tags": [
          "Vendors"
        ],
        "summary": "Update vendor",
        "description": "Validate related events; null agreed cost is unknown.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "vendorId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Vendor"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VendorPatch"
              }
            }
          }
        }
      },
      "delete": {
        "operationId": "deleteVendor",
        "tags": [
          "Vendors"
        ],
        "summary": "Delete vendor",
        "description": "Unlink vendor from expenses; do not delete expenses.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "vendorId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/website": {
      "get": {
        "operationId": "getWebsiteSettings",
        "tags": [
          "Wedding website"
        ],
        "summary": "Get website settings",
        "description": "Read slug, public flag and selected photo IDs; frontend can preview with organizer data.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/WebsiteSettings"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "patch": {
        "operationId": "updateWebsiteSettings",
        "tags": [
          "Wedding website"
        ],
        "summary": "Update website settings",
        "description": "Publish/unpublish and customize unique normalized slug; selected READY own photos only; public site never includes gallery token.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/WebsiteSettings"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WebsitePatch"
              }
            }
          }
        }
      }
    },
    "/public/websites/{slug}": {
      "get": {
        "operationId": "getPublicWebsite",
        "tags": [
          "Wedding website"
        ],
        "summary": "Get public website",
        "description": "Published websites only; safe public projection and event list cursor (max 30); no RSVP directory, private gallery data or contacts.",
        "security": [],
        "x-access": "P",
        "parameters": [
          {
            "name": "slug",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[a-z0-9]+(?:-[a-z0-9]+)*$",
              "minLength": 3,
              "maxLength": 80
            }
          },
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 30,
              "default": 25
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/PublicWebsite"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/livestream": {
      "get": {
        "operationId": "getLivestream",
        "tags": [
          "Livestream"
        ],
        "summary": "Get livestream",
        "description": "Single configured stream.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/LivestreamSettings"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "put": {
        "operationId": "setLivestream",
        "tags": [
          "Livestream"
        ],
        "summary": "Set livestream",
        "description": "Replace config. If enabled, eventId and supported YouTube URL required. Parse to validated video ID; never fetch arbitrary URL. Disabled may clear both.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/LivestreamSettings"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LivestreamWrite"
              }
            }
          }
        }
      }
    },
    "/wedding/gallery": {
      "get": {
        "operationId": "getGallerySettings",
        "tags": [
          "Photos & QR"
        ],
        "summary": "Get gallery settings",
        "description": "Upload flag and wedding storage counters; includes covers.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/GallerySettings"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      },
      "patch": {
        "operationId": "updateGallerySettings",
        "tags": [
          "Photos & QR"
        ],
        "summary": "Update gallery settings",
        "description": "Toggle guest uploads, not gallery viewing. No automatic deletion.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/GallerySettings"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GalleryPatch"
              }
            }
          }
        }
      }
    },
    "/wedding/gallery/link": {
      "get": {
        "operationId": "getGalleryLink",
        "tags": [
          "Photos & QR"
        ],
        "summary": "Get gallery link",
        "description": "Recover authorized private share URL; render downloadable QR locally in frontend.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/GalleryLink"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/photos": {
      "get": {
        "operationId": "listPhotos",
        "tags": [
          "Photos & QR"
        ],
        "summary": "List photos",
        "description": "READY photos, default all kinds; signed view links expire. Sort newest first.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 24
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          },
          {
            "name": "kind",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "enum": [
                "COVER",
                "GALLERY"
              ]
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/Photo"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/photos/uploads": {
      "post": {
        "operationId": "reservePhotoUpload",
        "tags": [
          "Photos & QR"
        ],
        "summary": "Reserve photo upload",
        "description": "Reserve wedding/global bytes, create staging intent, issue signed POST policy. Same key returns original result, without extending permission.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          },
          {
            "name": "Idempotency-Key",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[A-Za-z0-9_-]{16,128}$"
            },
            "description": "Reuse for identical attempt; never reuse for changed payload."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/UploadIntent"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/UploadIntent"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UploadCreate"
              }
            }
          }
        }
      }
    },
    "/wedding/photos/uploads/{uploadId}/complete": {
      "post": {
        "operationId": "completePhotoUpload",
        "tags": [
          "Photos & QR"
        ],
        "summary": "Complete photo upload",
        "description": "Verify staged generation and actual image, promote create-only, settle counters once. Repeated completion returns same photo with fresh read URL. 202 when finalization pending.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "uploadId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/Photo"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "202": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/UploadPending"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "410": {
            "description": "Upload intent expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "502": {
            "description": "Provider failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/photos/{photoId}/download": {
      "get": {
        "operationId": "downloadPhoto",
        "tags": [
          "Photos & QR"
        ],
        "summary": "Download photo",
        "description": "Return expiring signed download URL for own READY photo; safe filename.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "photoId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/DownloadLink"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/wedding/photos/{photoId}": {
      "delete": {
        "operationId": "deletePhoto",
        "tags": [
          "Photos & QR"
        ],
        "summary": "Delete photo",
        "description": "Hide object, clear public refs, delete exact generation and settle quota; 503 if cleanup still pending (retry same DELETE). Already absent returns 204 without revealing other tenants.",
        "security": [
          {
            "sessionCookie": []
          }
        ],
        "x-access": "M",
        "parameters": [
          {
            "name": "photoId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          },
          {
            "name": "X-CSRF-Token",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "minLength": 16,
              "maxLength": 256
            },
            "description": "Session-bound token from GET /auth/session."
          }
        ],
        "responses": {
          "204": {
            "description": "No content",
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "401": {
            "description": "Session required or expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/public/gallery": {
      "get": {
        "operationId": "getPublicGallery",
        "tags": [
          "Guest photo uploads"
        ],
        "summary": "Get public gallery",
        "description": "Token-authorized gallery header; no internal metadata or accounts.",
        "security": [
          {
            "galleryToken": []
          }
        ],
        "x-access": "G",
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/GalleryInfo"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/public/gallery/photos": {
      "get": {
        "operationId": "listPublicGalleryPhotos",
        "tags": [
          "Guest photo uploads"
        ],
        "summary": "List public gallery photos",
        "description": "READY GALLERY photos only; signed URLs and minimal metadata; newest first.",
        "security": [
          {
            "galleryToken": []
          }
        ],
        "x-access": "G",
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 24
            }
          },
          {
            "name": "cursor",
            "in": "query",
            "required": false,
            "schema": {
              "type": "string",
              "maxLength": 1024
            },
            "description": "Opaque signed cursor; bound to resource, actor, filters and sort."
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "type": "array",
                      "items": {
                        "$ref": "#/components/schemas/GuestPhoto"
                      },
                      "minItems": 0
                    },
                    "pagination": {
                      "$ref": "#/components/schemas/Pagination"
                    }
                  },
                  "required": [
                    "success",
                    "data",
                    "pagination"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    },
    "/public/gallery/uploads": {
      "post": {
        "operationId": "reserveGuestUpload",
        "tags": [
          "Guest photo uploads"
        ],
        "summary": "Reserve guest upload",
        "description": "Verify gallery token, upload flag, rate limit and both quotas; guest may only upload GALLERY; direct signed POST.",
        "security": [
          {
            "galleryToken": []
          }
        ],
        "x-access": "G",
        "parameters": [
          {
            "name": "Idempotency-Key",
            "in": "header",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[A-Za-z0-9_-]{16,128}$"
            },
            "description": "Reuse for identical attempt; never reuse for changed payload."
          }
        ],
        "responses": {
          "201": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/UploadIntent"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/UploadIntent"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "415": {
            "description": "Unsupported media type",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        },
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GuestUploadCreate"
              }
            }
          }
        }
      }
    },
    "/public/gallery/uploads/{uploadId}/complete": {
      "post": {
        "operationId": "completeGuestUpload",
        "tags": [
          "Guest photo uploads"
        ],
        "summary": "Complete guest upload",
        "description": "Revalidate token and upload flag, exact intent actor binding; direct private publication after validation. Replays return same photo.",
        "security": [
          {
            "galleryToken": []
          }
        ],
        "x-access": "G",
        "parameters": [
          {
            "name": "uploadId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/GuestPhoto"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "202": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "const": true
                    },
                    "data": {
                      "$ref": "#/components/schemas/UploadPending"
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "400": {
            "description": "Invalid request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "403": {
            "description": "Forbidden or CSRF failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "404": {
            "description": "Resource or capability not found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "409": {
            "description": "Business rule conflict",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "410": {
            "description": "Upload intent expired",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "413": {
            "description": "Payload too large",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "422": {
            "description": "Semantic validation failed",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "429": {
            "description": "Rate or quota limit",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "Retry-After": {
                "schema": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 2678400
                },
                "description": "Seconds until eligible for retry, when known."
              },
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "500": {
            "description": "Unexpected failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "502": {
            "description": "Provider failure",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          },
          "503": {
            "description": "Temporarily unavailable",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Error"
                }
              }
            },
            "headers": {
              "X-Request-Id": {
                "schema": {
                  "type": "string"
                },
                "description": "Server tracing identifier."
              },
              "Cache-Control": {
                "schema": {
                  "const": "no-store"
                },
                "description": "No shared caching of API responses."
              }
            }
          }
        }
      }
    }
  },
  "components": {
    "securitySchemes": {
      "sessionCookie": {
        "type": "apiKey",
        "in": "cookie",
        "name": "mmm_session",
        "description": "Opaque HttpOnly Secure SameSite=Lax in production; MongoDB session. Mutations require X-CSRF-Token and valid Origin."
      },
      "invitationToken": {
        "type": "apiKey",
        "in": "header",
        "name": "X-Invitation-Token",
        "description": "Random capability from personalized link fragment; no session required."
      },
      "galleryToken": {
        "type": "apiKey",
        "in": "header",
        "name": "X-Gallery-Token",
        "description": "Random capability from private gallery link fragment; no session required."
      }
    },
    "schemas": {
      "ErrorDetail": {
        "type": "object",
        "properties": {
          "field": {
            "type": "string"
          },
          "message": {
            "type": "string"
          }
        },
        "required": [
          "field",
          "message"
        ],
        "additionalProperties": false
      },
      "Error": {
        "type": "object",
        "properties": {
          "success": {
            "const": false
          },
          "error": {
            "type": "object",
            "properties": {
              "code": {
                "type": "string"
              },
              "message": {
                "type": "string"
              },
              "details": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/ErrorDetail"
                },
                "minItems": 0
              }
            },
            "required": [
              "code",
              "message"
            ],
            "additionalProperties": false
          },
          "requestId": {
            "type": "string"
          }
        },
        "required": [
          "success",
          "error",
          "requestId"
        ],
        "additionalProperties": false
      },
      "Pagination": {
        "type": "object",
        "properties": {
          "limit": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100
          },
          "nextCursor": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "hasMore": {
            "type": "boolean"
          }
        },
        "required": [
          "limit",
          "nextCursor",
          "hasMore"
        ],
        "additionalProperties": false
      },
      "User": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "email": {
            "type": "string",
            "format": "email",
            "maxLength": 254
          },
          "avatarUrl": {
            "anyOf": [
              {
                "type": "string",
                "format": "uri",
                "maxLength": 8192
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "id",
          "name",
          "email",
          "avatarUrl"
        ],
        "additionalProperties": false
      },
      "MembershipSummary": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "weddingId": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "role": {
            "type": "string",
            "enum": [
              "ADMIN",
              "MANAGER"
            ]
          }
        },
        "required": [
          "id",
          "weddingId",
          "role"
        ],
        "additionalProperties": false
      },
      "Session": {
        "type": "object",
        "properties": {
          "user": {
            "$ref": "#/components/schemas/User"
          },
          "membership": {
            "anyOf": [
              {
                "$ref": "#/components/schemas/MembershipSummary"
              },
              {
                "type": "null"
              }
            ]
          },
          "csrfToken": {
            "type": "string"
          }
        },
        "required": [
          "user",
          "membership",
          "csrfToken"
        ],
        "additionalProperties": false
      },
      "WeddingCreate": {
        "type": "object",
        "properties": {
          "brideName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "groomName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "weddingDate": {
            "type": "string",
            "format": "date"
          },
          "city": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "location": {
            "type": "string",
            "minLength": 1,
            "maxLength": 500
          },
          "description": {
            "type": "string",
            "maxLength": 2000
          }
        },
        "required": [
          "brideName",
          "groomName",
          "title",
          "weddingDate",
          "city",
          "location"
        ],
        "additionalProperties": false
      },
      "WeddingPatch": {
        "type": "object",
        "properties": {
          "brideName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "groomName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "weddingDate": {
            "type": "string",
            "format": "date"
          },
          "city": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "location": {
            "type": "string",
            "minLength": 1,
            "maxLength": 500
          },
          "description": {
            "type": "string",
            "maxLength": 2000
          },
          "coverPhotoId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [],
        "additionalProperties": false,
        "minProperties": 1
      },
      "Storage": {
        "type": "object",
        "properties": {
          "usedBytes": {
            "type": "integer",
            "minimum": 0,
            "maximum": 1000000000
          },
          "reservedBytes": {
            "type": "integer",
            "minimum": 0,
            "maximum": 1000000000
          },
          "limitBytes": {
            "const": 1000000000
          }
        },
        "required": [
          "usedBytes",
          "reservedBytes",
          "limitBytes"
        ],
        "additionalProperties": false
      },
      "Wedding": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "brideName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "groomName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "weddingDate": {
            "type": "string",
            "format": "date"
          },
          "city": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "location": {
            "type": "string",
            "minLength": 1,
            "maxLength": 500
          },
          "description": {
            "type": "string",
            "maxLength": 2000
          },
          "coverPhotoId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "timezone": {
            "const": "Asia/Kolkata"
          },
          "currency": {
            "const": "INR"
          },
          "storage": {
            "$ref": "#/components/schemas/Storage"
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "brideName",
          "groomName",
          "title",
          "weddingDate",
          "city",
          "location",
          "timezone",
          "currency",
          "storage",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "WeddingCreated": {
        "type": "object",
        "properties": {
          "wedding": {
            "$ref": "#/components/schemas/Wedding"
          },
          "membership": {
            "$ref": "#/components/schemas/MembershipSummary"
          }
        },
        "required": [
          "wedding",
          "membership"
        ],
        "additionalProperties": false
      },
      "Organizer": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "user": {
            "$ref": "#/components/schemas/User"
          },
          "role": {
            "type": "string",
            "enum": [
              "ADMIN",
              "MANAGER"
            ]
          },
          "joinedAt": {
            "type": "string",
            "format": "date-time"
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "user",
          "role",
          "joinedAt",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "RoleChange": {
        "type": "object",
        "properties": {
          "role": {
            "type": "string",
            "enum": [
              "ADMIN",
              "MANAGER"
            ]
          }
        },
        "required": [
          "role"
        ],
        "additionalProperties": false
      },
      "OrganizerInviteCreate": {
        "type": "object",
        "properties": {
          "invitedEmail": {
            "type": "string",
            "format": "email",
            "maxLength": 254
          }
        },
        "required": [],
        "additionalProperties": false
      },
      "OrganizerInvite": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "invitedEmail": {
            "anyOf": [
              {
                "type": "string",
                "format": "email",
                "maxLength": 254
              },
              {
                "type": "null"
              }
            ]
          },
          "role": {
            "const": "MANAGER"
          },
          "status": {
            "type": "string",
            "enum": [
              "PENDING",
              "CONSUMED",
              "REVOKED",
              "EXPIRED"
            ]
          },
          "expiresAt": {
            "type": "string",
            "format": "date-time"
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "invitedEmail",
          "role",
          "status",
          "expiresAt",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "OrganizerInviteCreated": {
        "type": "object",
        "properties": {
          "invitation": {
            "$ref": "#/components/schemas/OrganizerInvite"
          },
          "joinUrl": {
            "type": "string",
            "format": "uri",
            "maxLength": 8192
          }
        },
        "required": [
          "invitation",
          "joinUrl"
        ],
        "additionalProperties": false
      },
      "OrganizerInviteAccept": {
        "type": "object",
        "properties": {
          "token": {
            "type": "string",
            "pattern": "^[A-Za-z0-9_-]{43}$"
          }
        },
        "required": [
          "token"
        ],
        "additionalProperties": false
      },
      "OrganizerInviteEmail": {
        "type": "object",
        "properties": {
          "token": {
            "type": "string",
            "pattern": "^[A-Za-z0-9_-]{43}$"
          }
        },
        "required": [
          "token"
        ],
        "additionalProperties": false
      },
      "EventCreate": {
        "type": "object",
        "properties": {
          "type": {
            "type": "string",
            "enum": [
              "ENGAGEMENT",
              "ROKA",
              "MEHENDI",
              "HALDI",
              "SANGEET",
              "COCKTAIL",
              "WEDDING",
              "RECEPTION",
              "CUSTOM"
            ]
          },
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "startAt": {
            "type": "string",
            "format": "date-time"
          },
          "endAt": {
            "anyOf": [
              {
                "type": "string",
                "format": "date-time"
              },
              {
                "type": "null"
              }
            ]
          },
          "venue": {
            "type": "string",
            "minLength": 1,
            "maxLength": 300
          },
          "address": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 1,
                "maxLength": 500
              },
              {
                "type": "null"
              }
            ]
          },
          "description": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "type",
          "name",
          "startAt",
          "venue"
        ],
        "additionalProperties": false
      },
      "EventPatch": {
        "type": "object",
        "properties": {
          "type": {
            "type": "string",
            "enum": [
              "ENGAGEMENT",
              "ROKA",
              "MEHENDI",
              "HALDI",
              "SANGEET",
              "COCKTAIL",
              "WEDDING",
              "RECEPTION",
              "CUSTOM"
            ]
          },
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "startAt": {
            "type": "string",
            "format": "date-time"
          },
          "endAt": {
            "anyOf": [
              {
                "type": "string",
                "format": "date-time"
              },
              {
                "type": "null"
              }
            ]
          },
          "venue": {
            "type": "string",
            "minLength": 1,
            "maxLength": 300
          },
          "address": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 1,
                "maxLength": 500
              },
              {
                "type": "null"
              }
            ]
          },
          "description": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [],
        "additionalProperties": false,
        "minProperties": 1
      },
      "Event": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "type": {
            "type": "string",
            "enum": [
              "ENGAGEMENT",
              "ROKA",
              "MEHENDI",
              "HALDI",
              "SANGEET",
              "COCKTAIL",
              "WEDDING",
              "RECEPTION",
              "CUSTOM"
            ]
          },
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "startAt": {
            "type": "string",
            "format": "date-time"
          },
          "endAt": {
            "anyOf": [
              {
                "type": "string",
                "format": "date-time"
              },
              {
                "type": "null"
              }
            ]
          },
          "venue": {
            "type": "string",
            "minLength": 1,
            "maxLength": 300
          },
          "address": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 1,
                "maxLength": 500
              },
              {
                "type": "null"
              }
            ]
          },
          "description": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "type",
          "name",
          "startAt",
          "venue",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "TaskCreate": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "description": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          },
          "dueDate": {
            "type": "string",
            "format": "date"
          },
          "status": {
            "type": "string",
            "enum": [
              "TODO",
              "IN_PROGRESS",
              "COMPLETED"
            ]
          },
          "priority": {
            "type": "string",
            "enum": [
              "LOW",
              "MEDIUM",
              "HIGH"
            ]
          },
          "assignedMembershipId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "eventId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "title",
          "dueDate"
        ],
        "additionalProperties": false
      },
      "TaskPatch": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "description": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          },
          "dueDate": {
            "type": "string",
            "format": "date"
          },
          "status": {
            "type": "string",
            "enum": [
              "TODO",
              "IN_PROGRESS",
              "COMPLETED"
            ]
          },
          "priority": {
            "type": "string",
            "enum": [
              "LOW",
              "MEDIUM",
              "HIGH"
            ]
          },
          "assignedMembershipId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "eventId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [],
        "additionalProperties": false,
        "minProperties": 1
      },
      "Task": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "description": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          },
          "dueDate": {
            "type": "string",
            "format": "date"
          },
          "status": {
            "type": "string",
            "enum": [
              "TODO",
              "IN_PROGRESS",
              "COMPLETED"
            ]
          },
          "priority": {
            "type": "string",
            "enum": [
              "LOW",
              "MEDIUM",
              "HIGH"
            ]
          },
          "assignedMembershipId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "eventId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "title",
          "dueDate",
          "status",
          "priority",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "GuestCreate": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "email": {
            "anyOf": [
              {
                "type": "string",
                "format": "email",
                "maxLength": 254
              },
              {
                "type": "null"
              }
            ]
          },
          "phone": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 3,
                "maxLength": 32
              },
              {
                "type": "null"
              }
            ]
          },
          "allowedCount": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100
          },
          "eventIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 0,
            "maxItems": 200,
            "uniqueItems": true
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "name",
          "allowedCount"
        ],
        "additionalProperties": false
      },
      "GuestPatch": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "email": {
            "anyOf": [
              {
                "type": "string",
                "format": "email",
                "maxLength": 254
              },
              {
                "type": "null"
              }
            ]
          },
          "phone": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 3,
                "maxLength": 32
              },
              {
                "type": "null"
              }
            ]
          },
          "allowedCount": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100
          },
          "eventIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 0,
            "maxItems": 200,
            "uniqueItems": true
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [],
        "additionalProperties": false,
        "minProperties": 1
      },
      "Rsvp": {
        "type": "object",
        "properties": {
          "status": {
            "type": "string",
            "enum": [
              "PENDING",
              "ATTENDING",
              "NOT_ATTENDING"
            ]
          },
          "attendingCount": {
            "anyOf": [
              {
                "type": "integer",
                "minimum": 0,
                "maximum": 100
              },
              {
                "type": "null"
              }
            ]
          },
          "respondedAt": {
            "anyOf": [
              {
                "type": "string",
                "format": "date-time"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "status",
          "attendingCount",
          "respondedAt"
        ],
        "additionalProperties": false
      },
      "GuestRsvpWrite": {
        "oneOf": [
          {
            "type": "object",
            "properties": {
              "status": {
                "const": "ATTENDING"
              },
              "attendingCount": {
                "type": "integer",
                "minimum": 1,
                "maximum": 100
              }
            },
            "required": [
              "status",
              "attendingCount"
            ],
            "additionalProperties": false
          },
          {
            "type": "object",
            "properties": {
              "status": {
                "const": "NOT_ATTENDING"
              },
              "attendingCount": {
                "const": 0
              }
            },
            "required": [
              "status",
              "attendingCount"
            ],
            "additionalProperties": false
          }
        ]
      },
      "OrganizerRsvpWrite": {
        "oneOf": [
          {
            "type": "object",
            "properties": {
              "status": {
                "const": "ATTENDING"
              },
              "attendingCount": {
                "type": "integer",
                "minimum": 1,
                "maximum": 100
              }
            },
            "required": [
              "status",
              "attendingCount"
            ],
            "additionalProperties": false
          },
          {
            "type": "object",
            "properties": {
              "status": {
                "const": "NOT_ATTENDING"
              },
              "attendingCount": {
                "const": 0
              }
            },
            "required": [
              "status",
              "attendingCount"
            ],
            "additionalProperties": false
          },
          {
            "type": "object",
            "properties": {
              "status": {
                "const": "PENDING"
              },
              "attendingCount": {
                "type": "null"
              }
            },
            "required": [
              "status",
              "attendingCount"
            ],
            "additionalProperties": false
          }
        ]
      },
      "Guest": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "email": {
            "anyOf": [
              {
                "type": "string",
                "format": "email",
                "maxLength": 254
              },
              {
                "type": "null"
              }
            ]
          },
          "phone": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 3,
                "maxLength": 32
              },
              {
                "type": "null"
              }
            ]
          },
          "allowedCount": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100
          },
          "eventIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 0,
            "maxItems": 200,
            "uniqueItems": true
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          },
          "rsvp": {
            "$ref": "#/components/schemas/Rsvp"
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "name",
          "allowedCount",
          "eventIds",
          "rsvp",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "ShareInvitation": {
        "type": "object",
        "properties": {
          "invitationUrl": {
            "type": "string",
            "format": "uri",
            "maxLength": 8192
          },
          "whatsappText": {
            "type": "string",
            "maxLength": 3000
          },
          "canSend": {
            "type": "boolean"
          },
          "lastEmailStatus": {
            "anyOf": [
              {
                "type": "string",
                "enum": [
                  "RESERVED",
                  "ACCEPTED",
                  "FAILED",
                  "UNKNOWN"
                ]
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "invitationUrl",
          "whatsappText",
          "canSend",
          "lastEmailStatus"
        ],
        "additionalProperties": false
      },
      "ExpenseCreate": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "amountPaise": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100000000000
          },
          "expenseDate": {
            "type": "string",
            "format": "date"
          },
          "category": {
            "type": "string",
            "enum": [
              "VENUE",
              "CATERING",
              "PHOTOGRAPHY",
              "DECORATION",
              "CLOTHING",
              "JEWELRY",
              "ENTERTAINMENT",
              "TRAVEL",
              "GIFTS",
              "INVITATIONS",
              "MISCELLANEOUS"
            ]
          },
          "eventId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "vendorId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "title",
          "amountPaise",
          "expenseDate",
          "category"
        ],
        "additionalProperties": false
      },
      "ExpensePatch": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "amountPaise": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100000000000
          },
          "expenseDate": {
            "type": "string",
            "format": "date"
          },
          "category": {
            "type": "string",
            "enum": [
              "VENUE",
              "CATERING",
              "PHOTOGRAPHY",
              "DECORATION",
              "CLOTHING",
              "JEWELRY",
              "ENTERTAINMENT",
              "TRAVEL",
              "GIFTS",
              "INVITATIONS",
              "MISCELLANEOUS"
            ]
          },
          "eventId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "vendorId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [],
        "additionalProperties": false,
        "minProperties": 1
      },
      "Expense": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "amountPaise": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100000000000
          },
          "expenseDate": {
            "type": "string",
            "format": "date"
          },
          "category": {
            "type": "string",
            "enum": [
              "VENUE",
              "CATERING",
              "PHOTOGRAPHY",
              "DECORATION",
              "CLOTHING",
              "JEWELRY",
              "ENTERTAINMENT",
              "TRAVEL",
              "GIFTS",
              "INVITATIONS",
              "MISCELLANEOUS"
            ]
          },
          "eventId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "vendorId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "title",
          "amountPaise",
          "expenseDate",
          "category",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "VendorCreate": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "category": {
            "type": "string",
            "enum": [
              "VENUE",
              "CATERING",
              "PHOTOGRAPHY",
              "DECORATION",
              "ENTERTAINMENT",
              "MAKEUP",
              "MISCELLANEOUS"
            ]
          },
          "phone": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 3,
                "maxLength": 32
              },
              {
                "type": "null"
              }
            ]
          },
          "email": {
            "anyOf": [
              {
                "type": "string",
                "format": "email",
                "maxLength": 254
              },
              {
                "type": "null"
              }
            ]
          },
          "agreedCostPaise": {
            "anyOf": [
              {
                "type": "integer",
                "minimum": 0,
                "maximum": 100000000000
              },
              {
                "type": "null"
              }
            ]
          },
          "eventIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 0,
            "maxItems": 200,
            "uniqueItems": true
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "name",
          "category"
        ],
        "additionalProperties": false
      },
      "VendorPatch": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "category": {
            "type": "string",
            "enum": [
              "VENUE",
              "CATERING",
              "PHOTOGRAPHY",
              "DECORATION",
              "ENTERTAINMENT",
              "MAKEUP",
              "MISCELLANEOUS"
            ]
          },
          "phone": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 3,
                "maxLength": 32
              },
              {
                "type": "null"
              }
            ]
          },
          "email": {
            "anyOf": [
              {
                "type": "string",
                "format": "email",
                "maxLength": 254
              },
              {
                "type": "null"
              }
            ]
          },
          "agreedCostPaise": {
            "anyOf": [
              {
                "type": "integer",
                "minimum": 0,
                "maximum": 100000000000
              },
              {
                "type": "null"
              }
            ]
          },
          "eventIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 0,
            "maxItems": 200,
            "uniqueItems": true
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [],
        "additionalProperties": false,
        "minProperties": 1
      },
      "Vendor": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "category": {
            "type": "string",
            "enum": [
              "VENUE",
              "CATERING",
              "PHOTOGRAPHY",
              "DECORATION",
              "ENTERTAINMENT",
              "MAKEUP",
              "MISCELLANEOUS"
            ]
          },
          "phone": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 3,
                "maxLength": 32
              },
              {
                "type": "null"
              }
            ]
          },
          "email": {
            "anyOf": [
              {
                "type": "string",
                "format": "email",
                "maxLength": 254
              },
              {
                "type": "null"
              }
            ]
          },
          "agreedCostPaise": {
            "anyOf": [
              {
                "type": "integer",
                "minimum": 0,
                "maximum": 100000000000
              },
              {
                "type": "null"
              }
            ]
          },
          "eventIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 0,
            "maxItems": 200,
            "uniqueItems": true
          },
          "notes": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "name",
          "category",
          "eventIds",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "ExpenseCategoryTotal": {
        "type": "object",
        "properties": {
          "category": {
            "type": "string",
            "enum": [
              "VENUE",
              "CATERING",
              "PHOTOGRAPHY",
              "DECORATION",
              "CLOTHING",
              "JEWELRY",
              "ENTERTAINMENT",
              "TRAVEL",
              "GIFTS",
              "INVITATIONS",
              "MISCELLANEOUS"
            ]
          },
          "totalPaise": {
            "type": "integer",
            "minimum": 0,
            "maximum": 9007199254740991
          }
        },
        "required": [
          "category",
          "totalPaise"
        ],
        "additionalProperties": false
      },
      "ExpenseSummary": {
        "type": "object",
        "properties": {
          "currency": {
            "const": "INR"
          },
          "totalPaise": {
            "type": "integer",
            "minimum": 0,
            "maximum": 9007199254740991
          },
          "byCategory": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/ExpenseCategoryTotal"
            },
            "minItems": 0
          }
        },
        "required": [
          "currency",
          "totalPaise",
          "byCategory"
        ],
        "additionalProperties": false
      },
      "Dashboard": {
        "type": "object",
        "properties": {
          "wedding": {
            "type": "object",
            "properties": {
              "brideName": {
                "type": "string",
                "minLength": 1,
                "maxLength": 200
              },
              "groomName": {
                "type": "string",
                "minLength": 1,
                "maxLength": 200
              },
              "title": {
                "type": "string",
                "minLength": 1,
                "maxLength": 200
              },
              "weddingDate": {
                "type": "string",
                "format": "date"
              },
              "daysUntilWedding": {
                "type": "integer"
              }
            },
            "required": [
              "brideName",
              "groomName",
              "title",
              "weddingDate",
              "daysUntilWedding"
            ],
            "additionalProperties": false
          },
          "events": {
            "type": "object",
            "properties": {
              "total": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "upcoming": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Event"
                },
                "minItems": 0,
                "maxItems": 5
              }
            },
            "required": [
              "total",
              "upcoming"
            ],
            "additionalProperties": false
          },
          "tasks": {
            "type": "object",
            "properties": {
              "total": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "completed": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "upcoming": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Task"
                },
                "minItems": 0,
                "maxItems": 5
              }
            },
            "required": [
              "total",
              "completed",
              "upcoming"
            ],
            "additionalProperties": false
          },
          "guests": {
            "type": "object",
            "properties": {
              "totalRecords": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "invitedGroups": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "invitedPeople": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "rsvpPending": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "rsvpAttending": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "rsvpNotAttending": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              },
              "confirmedAttendees": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              }
            },
            "required": [
              "totalRecords",
              "invitedGroups",
              "invitedPeople",
              "rsvpPending",
              "rsvpAttending",
              "rsvpNotAttending",
              "confirmedAttendees"
            ],
            "additionalProperties": false
          },
          "totalExpensesPaise": {
            "type": "integer",
            "minimum": 0,
            "maximum": 9007199254740991
          },
          "totalVendors": {
            "type": "integer",
            "minimum": 0,
            "maximum": 9007199254740991
          },
          "photoCount": {
            "type": "integer",
            "minimum": 0,
            "maximum": 9007199254740991
          },
          "storage": {
            "$ref": "#/components/schemas/Storage"
          }
        },
        "required": [
          "wedding",
          "events",
          "tasks",
          "guests",
          "totalExpensesPaise",
          "totalVendors",
          "photoCount",
          "storage"
        ],
        "additionalProperties": false
      },
      "WebsiteSettings": {
        "type": "object",
        "properties": {
          "slug": {
            "type": "string",
            "pattern": "^[a-z0-9]+(?:-[a-z0-9]+)*$",
            "minLength": 3,
            "maxLength": 80
          },
          "isPublished": {
            "type": "boolean"
          },
          "selectedPhotoIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 0,
            "maxItems": 24,
            "uniqueItems": true
          }
        },
        "required": [
          "slug",
          "isPublished",
          "selectedPhotoIds"
        ],
        "additionalProperties": false
      },
      "WebsitePatch": {
        "type": "object",
        "properties": {
          "slug": {
            "type": "string",
            "pattern": "^[a-z0-9]+(?:-[a-z0-9]+)*$",
            "minLength": 3,
            "maxLength": 80
          },
          "isPublished": {
            "type": "boolean"
          },
          "selectedPhotoIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 0,
            "maxItems": 24,
            "uniqueItems": true
          }
        },
        "required": [],
        "additionalProperties": false,
        "minProperties": 1
      },
      "LivestreamSettings": {
        "type": "object",
        "properties": {
          "enabled": {
            "type": "boolean"
          },
          "eventId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "youtubeVideoId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[A-Za-z0-9_-]{11}$"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "enabled",
          "eventId",
          "youtubeVideoId"
        ],
        "additionalProperties": false
      },
      "LivestreamWrite": {
        "type": "object",
        "properties": {
          "enabled": {
            "type": "boolean"
          },
          "eventId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "youtubeUrl": {
            "anyOf": [
              {
                "type": "string",
                "format": "uri",
                "maxLength": 8192
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "enabled",
          "eventId",
          "youtubeUrl"
        ],
        "additionalProperties": false
      },
      "MediaView": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "viewUrl": {
            "type": "string",
            "format": "uri",
            "maxLength": 8192
          },
          "expiresAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "viewUrl",
          "expiresAt"
        ],
        "additionalProperties": false
      },
      "PublicEvent": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "type": {
            "type": "string",
            "enum": [
              "ENGAGEMENT",
              "ROKA",
              "MEHENDI",
              "HALDI",
              "SANGEET",
              "COCKTAIL",
              "WEDDING",
              "RECEPTION",
              "CUSTOM"
            ]
          },
          "startAt": {
            "type": "string",
            "format": "date-time"
          },
          "endAt": {
            "anyOf": [
              {
                "type": "string",
                "format": "date-time"
              },
              {
                "type": "null"
              }
            ]
          },
          "venue": {
            "type": "string",
            "minLength": 1,
            "maxLength": 300
          },
          "address": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 1,
                "maxLength": 500
              },
              {
                "type": "null"
              }
            ]
          },
          "description": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "name",
          "type",
          "startAt",
          "venue"
        ],
        "additionalProperties": false
      },
      "PublicCouple": {
        "type": "object",
        "properties": {
          "brideName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "groomName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "weddingDate": {
            "type": "string",
            "format": "date"
          },
          "city": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "location": {
            "type": "string",
            "minLength": 1,
            "maxLength": 500
          },
          "description": {
            "anyOf": [
              {
                "type": "string",
                "maxLength": 2000
              },
              {
                "type": "null"
              }
            ]
          },
          "cover": {
            "anyOf": [
              {
                "$ref": "#/components/schemas/MediaView"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "brideName",
          "groomName",
          "title",
          "weddingDate",
          "city",
          "location",
          "cover"
        ],
        "additionalProperties": false
      },
      "PublicWebsite": {
        "type": "object",
        "properties": {
          "couple": {
            "$ref": "#/components/schemas/PublicCouple"
          },
          "events": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/PublicEvent"
            },
            "minItems": 0,
            "maxItems": 30
          },
          "eventPagination": {
            "$ref": "#/components/schemas/Pagination"
          },
          "photos": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/MediaView"
            },
            "minItems": 0,
            "maxItems": 24
          },
          "livestream": {
            "anyOf": [
              {
                "type": "object",
                "properties": {
                  "eventName": {
                    "type": "string",
                    "minLength": 1,
                    "maxLength": 200
                  },
                  "youtubeVideoId": {
                    "type": "string",
                    "pattern": "^[A-Za-z0-9_-]{11}$"
                  }
                },
                "required": [
                  "eventName",
                  "youtubeVideoId"
                ],
                "additionalProperties": false
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "couple",
          "events",
          "eventPagination",
          "photos",
          "livestream"
        ],
        "additionalProperties": false
      },
      "PublicInvitation": {
        "type": "object",
        "properties": {
          "couple": {
            "$ref": "#/components/schemas/PublicCouple"
          },
          "guestName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "allowedCount": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100
          },
          "events": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/PublicEvent"
            },
            "minItems": 0,
            "maxItems": 200
          },
          "rsvp": {
            "$ref": "#/components/schemas/Rsvp"
          },
          "canRespond": {
            "type": "boolean"
          }
        },
        "required": [
          "couple",
          "guestName",
          "allowedCount",
          "events",
          "rsvp",
          "canRespond"
        ],
        "additionalProperties": false
      },
      "GallerySettings": {
        "type": "object",
        "properties": {
          "guestUploadsEnabled": {
            "type": "boolean"
          },
          "storage": {
            "$ref": "#/components/schemas/Storage"
          }
        },
        "required": [
          "guestUploadsEnabled",
          "storage"
        ],
        "additionalProperties": false
      },
      "GalleryPatch": {
        "type": "object",
        "properties": {
          "guestUploadsEnabled": {
            "type": "boolean"
          }
        },
        "required": [
          "guestUploadsEnabled"
        ],
        "additionalProperties": false
      },
      "GalleryLink": {
        "type": "object",
        "properties": {
          "galleryUrl": {
            "type": "string",
            "format": "uri",
            "maxLength": 8192
          }
        },
        "required": [
          "galleryUrl"
        ],
        "additionalProperties": false
      },
      "Photo": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "kind": {
            "type": "string",
            "enum": [
              "COVER",
              "GALLERY"
            ]
          },
          "sizeBytes": {
            "type": "integer",
            "minimum": 1,
            "maximum": 5000000
          },
          "contentType": {
            "type": "string",
            "enum": [
              "image/jpeg",
              "image/png",
              "image/webp"
            ]
          },
          "originalFileName": {
            "anyOf": [
              {
                "type": "string",
                "minLength": 1,
                "maxLength": 255
              },
              {
                "type": "null"
              }
            ]
          },
          "uploadedByType": {
            "type": "string",
            "enum": [
              "ORGANIZER",
              "GUEST"
            ]
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "viewUrl": {
            "type": "string",
            "format": "uri",
            "maxLength": 8192
          },
          "expiresAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "kind",
          "sizeBytes",
          "contentType",
          "uploadedByType",
          "createdAt",
          "viewUrl",
          "expiresAt"
        ],
        "additionalProperties": false
      },
      "GuestPhoto": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "viewUrl": {
            "type": "string",
            "format": "uri",
            "maxLength": 8192
          },
          "expiresAt": {
            "type": "string",
            "format": "date-time"
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "viewUrl",
          "expiresAt",
          "createdAt"
        ],
        "additionalProperties": false
      },
      "GalleryInfo": {
        "type": "object",
        "properties": {
          "brideName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "groomName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "guestUploadsEnabled": {
            "type": "boolean"
          }
        },
        "required": [
          "brideName",
          "groomName",
          "title",
          "guestUploadsEnabled"
        ],
        "additionalProperties": false
      },
      "UploadCreate": {
        "type": "object",
        "properties": {
          "kind": {
            "type": "string",
            "enum": [
              "COVER",
              "GALLERY"
            ]
          },
          "originalFileName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 255
          },
          "sizeBytes": {
            "type": "integer",
            "minimum": 1,
            "maximum": 5000000
          },
          "contentType": {
            "type": "string",
            "enum": [
              "image/jpeg",
              "image/png",
              "image/webp"
            ]
          }
        },
        "required": [
          "kind",
          "sizeBytes",
          "contentType"
        ],
        "additionalProperties": false
      },
      "GuestUploadCreate": {
        "type": "object",
        "properties": {
          "kind": {
            "const": "GALLERY"
          },
          "originalFileName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 255
          },
          "sizeBytes": {
            "type": "integer",
            "minimum": 1,
            "maximum": 5000000
          },
          "contentType": {
            "type": "string",
            "enum": [
              "image/jpeg",
              "image/png",
              "image/webp"
            ]
          }
        },
        "required": [
          "kind",
          "sizeBytes",
          "contentType"
        ],
        "additionalProperties": false
      },
      "SignedPost": {
        "type": "object",
        "properties": {
          "method": {
            "const": "POST"
          },
          "url": {
            "type": "string",
            "format": "uri",
            "maxLength": 8192
          },
          "fields": {
            "type": "object",
            "additionalProperties": {
              "type": "string"
            }
          }
        },
        "required": [
          "method",
          "url",
          "fields"
        ],
        "additionalProperties": false
      },
      "UploadIntent": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "state": {
            "type": "string",
            "enum": [
              "RESERVED",
              "FINALIZING",
              "COMPLETED",
              "EXPIRED",
              "FAILED"
            ]
          },
          "expiresAt": {
            "type": "string",
            "format": "date-time"
          },
          "upload": {
            "anyOf": [
              {
                "$ref": "#/components/schemas/SignedPost"
              },
              {
                "type": "null"
              }
            ]
          },
          "photoId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "id",
          "state",
          "expiresAt",
          "upload",
          "photoId"
        ],
        "additionalProperties": false
      },
      "UploadPending": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "state": {
            "const": "FINALIZING"
          },
          "retryAfterSeconds": {
            "type": "integer",
            "minimum": 1,
            "maximum": 60
          }
        },
        "required": [
          "id",
          "state",
          "retryAfterSeconds"
        ],
        "additionalProperties": false
      },
      "DownloadLink": {
        "type": "object",
        "properties": {
          "url": {
            "type": "string",
            "format": "uri",
            "maxLength": 8192
          },
          "expiresAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "url",
          "expiresAt"
        ],
        "additionalProperties": false
      },
      "GuestEmailCreate": {
        "type": "object",
        "properties": {
          "guestIds": {
            "type": "array",
            "items": {
              "type": "string",
              "pattern": "^[0-9a-fA-F]{24}$"
            },
            "minItems": 1,
            "maxItems": 20,
            "uniqueItems": true
          }
        },
        "required": [
          "guestIds"
        ],
        "additionalProperties": false
      },
      "EmailRecipient": {
        "type": "object",
        "properties": {
          "guestId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "organizerInvitationId": {
            "anyOf": [
              {
                "type": "string",
                "pattern": "^[0-9a-fA-F]{24}$"
              },
              {
                "type": "null"
              }
            ]
          },
          "status": {
            "type": "string",
            "enum": [
              "RESERVED",
              "ACCEPTED",
              "FAILED",
              "UNKNOWN"
            ]
          },
          "errorCode": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "status",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "EmailBatch": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[0-9a-fA-F]{24}$"
          },
          "kind": {
            "type": "string",
            "enum": [
              "GUEST_INVITATION",
              "ORGANIZER_INVITATION"
            ]
          },
          "status": {
            "type": "string",
            "enum": [
              "PENDING",
              "SUBMITTING",
              "COMPLETED",
              "PARTIAL",
              "FAILED",
              "UNKNOWN"
            ]
          },
          "recipients": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/EmailRecipient"
            },
            "minItems": 1,
            "maxItems": 20
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time"
          }
        },
        "required": [
          "id",
          "kind",
          "status",
          "recipients",
          "createdAt",
          "updatedAt"
        ],
        "additionalProperties": false
      },
      "EmailAvailability": {
        "type": "object",
        "properties": {
          "enabled": {
            "type": "boolean"
          },
          "maxGuestRecipientsNow": {
            "type": "integer",
            "minimum": 0,
            "maximum": 20
          },
          "nextResetAt": {
            "anyOf": [
              {
                "type": "string",
                "format": "date-time"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "enabled",
          "maxGuestRecipientsNow",
          "nextResetAt"
        ],
        "additionalProperties": false
      },
      "Health": {
        "type": "object",
        "properties": {
          "status": {
            "const": "ok"
          }
        },
        "required": [
          "status"
        ],
        "additionalProperties": false
      }
    }
  }
}
```
