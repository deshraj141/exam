pipeline {
    agent any

    environment {
        IMAGE_NAME = "deshraj141/cicd-app"
        IMAGE_TAG = "v1"
    }

    stages {
        stage('Checkout') {
            steps {
                git 'https://github.com/deshraj141/exam.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME:$IMAGE_TAG .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                sh 'docker login -u deshraj141 -p your_password_or_token'
                sh 'docker push $IMAGE_NAME:$IMAGE_TAG'
            }
        }

        stage('Deploy to Swarm') {
            steps {
                sh 'docker service update --image $IMAGE_NAME:$IMAGE_TAG cicd-app || docker service create --name cicd-app -p 3000:3000 $IMAGE_NAME:$IMAGE_TAG'
            }
        }
    }
}