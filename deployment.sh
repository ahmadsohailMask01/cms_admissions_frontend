docker rm -f bzu-admissions-frontend

docker build -t bzu-admissions-frontend .

docker run -d -p 4005:80 --name bzu-admissions-frontend bzu-admissions-frontend
