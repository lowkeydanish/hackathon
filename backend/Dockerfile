# --------------------------
# Stage 1 — Maven dependencies
# --------------------------
FROM maven:3.9.6-eclipse-temurin-17 AS deps
WORKDIR /app

# Copy only pom.xml first (to cache dependencies)
COPY pom.xml .
RUN mvn -B dependency:go-offline

# --------------------------
# Stage 2 — Build Spring Boot application
# --------------------------
FROM deps AS build
COPY src ./src
RUN mvn -B clean package -DskipTests

# --------------------------
# Stage 3 — Runtime (lightweight JRE only)
# --------------------------
FROM eclipse-temurin:17-jre-alpine AS runtime
WORKDIR /app

# Create non-root user
RUN addgroup -S spring && adduser -S spring -G spring
USER spring:spring

# Copy JAR from build stage
COPY --from=build /app/target/*.jar app.jar

# Expose backend on 8081
EXPOSE 8081

# Run with overridden server port
ENTRYPOINT ["java","-jar","app.jar","--server.port=8081"]

