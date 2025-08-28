const swaggerSpec = {
    openapi: "3.0.0",
    info: {
      title: "Books API",
      version: "1.0.0",
      description: "API documentation for Books API with Redis + TypeORM",
    },
    servers: [{ url: "http://localhost:4000/api" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    paths: {
      "/auth/signup": {
        post: {
          summary: "Register a new user",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", format: "email" },
                    password: { type: "string", minLength: 6 },
                    role: { type: "string", enum: ["user", "admin"], description: "Optional; defaults to user" }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: "User registered successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      user: {
                        type: "object",
                        properties: {
                          id: { type: "integer" },
                          email: { type: "string" },
                          role: { type: "string", enum: ["user", "admin"] },
                          createdAt: { type: "string", format: "date-time" }
                        }
                      },
                      token: { type: "string" }
                    }
                  }
                }
              }
            },
            400: { description: "Validation error or user already exists" }
          }
        }
      },
  
      "/auth/login": {
        post: {
          summary: "Login user",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", format: "email" },
                    password: { type: "string" }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: "Login successful",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      user: {
                        type: "object",
                        properties: {
                          id: { type: "integer" },
                          email: { type: "string" },
                          role: { type: "string", enum: ["user", "admin"] },
                          createdAt: { type: "string", format: "date-time" }
                        }
                      },
                      token: { type: "string" }
                    }
                  }
                }
              }
            },
            400: { description: "Invalid credentials" }
          }
        }
      },
  
      // User: read-only
      "/books": {
        get: {
          summary: "Get all books (user read-only)",
          tags: ["Books"],
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "List of books",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "integer" },
                        title: { type: "string" },
                        author: { type: "string" },
                        publishedYear: { type: "integer" },
                        genre: { type: "string" },
                        createdAt: { type: "string", format: "date-time" }
                      }
                    }
                  }
                }
              }
            },
            401: { description: "Unauthorized" }
          }
        }
      },
  
      "/books/{id}": {
        get: {
          summary: "Get book by id (user read-only)",
          tags: ["Books"],
          security: [{ bearerAuth: [] }],
          parameters: [
            { in: "path", name: "id", required: true, schema: { type: "integer" }, description: "Book ID" }
          ],
          responses: {
            200: { description: "OK" },
            401: { description: "Unauthorized" },
            404: { description: "Book not found" }
          }
        }
      },
  
      // Admin: manage all users' books
      "/books/admin": {
        post: {
          summary: "Admin: Add book for a user",
          tags: ["Books"],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "author"],
                  properties: {
                    title: { type: "string", minLength: 2 },
                    author: { type: "string", minLength: 2 },
                    publishedYear: { type: "integer", minimum: 1800, maximum: 2100 },
                    genre: { type: "string", minLength: 2 },
                    userId: { type: "integer", description: "Owner user id (optional). If omitted, book is global." }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: "Book created" },
            401: { description: "Unauthorized" },
            403: { description: "Forbidden (admin only)" }
          }
        }
      },
  
      "/books/admin/{id}": {
        patch: {
          summary: "Admin: Update any book by id",
          tags: ["Books"],
          security: [{ bearerAuth: [] }],
          parameters: [
            { in: "path", name: "id", required: true, schema: { type: "integer" }, description: "Book ID" }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string", minLength: 2 },
                    author: { type: "string", minLength: 2 },
                    publishedYear: { type: "integer", minimum: 1800, maximum: 2100 },
                    genre: { type: "string", minLength: 2 }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: "Book updated" },
            401: { description: "Unauthorized" },
            403: { description: "Forbidden (admin only)" },
            404: { description: "Book not found" }
          }
        },
        delete: {
          summary: "Admin: Delete any book by id",
          tags: ["Books"],
          security: [{ bearerAuth: [] }],
          parameters: [
            { in: "path", name: "id", required: true, schema: { type: "integer" }, description: "Book ID" }
          ],
          responses: {
            200: { description: "Book deleted" },
            401: { description: "Unauthorized" },
            403: { description: "Forbidden (admin only)" },
            404: { description: "Book not found" }
          }
        }
      },
  
      "/books/admin/all": {
        get: {
          summary: "Admin: Get all users' books",
          tags: ["Books"],
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: "List of all books" },
            401: { description: "Unauthorized" },
            403: { description: "Forbidden (admin only)" }
          }
        }
      }
    }
  };
  
  export default swaggerSpec;