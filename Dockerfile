# Use the Deno image as the base image
FROM denoland/deno:latest

# Set the working directory in the container
WORKDIR /app

# Copy the current directory contents into the container at /app
COPY . .

# Cache the dependencies
RUN deno cache mod.ts

# Run the server when the container launches
CMD ["deno", "run", "--allow-net", "--allow-env", "mod.ts"]
