#!/bin/bash
mkdir -p out
javac -encoding UTF-8 -d out $(find src -name "*.java")
if [ $? -ne 0 ]; then
  echo "ПОМИЛКА КОМПІЛЯЦІЇ JAVA!"
  exit 1
fi
java -cp out tour.system.api.RestApiServer
