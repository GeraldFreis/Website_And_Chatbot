FROM node:20-bookworm

WORKDIR /myapp/server

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 4000
CMD ["npm", "start"]

# FROM node:20-bookworm

# WORKDIR /myapp/server

# RUN apt-get update && \
#     apt-get install -y python3 python3-venv python3-distutils python3-pip && \
#     rm -rf /var/lib/apt/lists/*

# RUN python3 -m venv /opt/venv
# ENV PATH="/opt/venv/bin:$PATH"

# COPY requirements.txt ./
# RUN python3 -m pip install --no-cache-dir -r requirements.txt

# COPY package*.json ./
# RUN npm install

# COPY . .

# COPY start.sh .
# RUN chmod u+x start.sh

# EXPOSE 4000 5000
# CMD ["./start.sh"]