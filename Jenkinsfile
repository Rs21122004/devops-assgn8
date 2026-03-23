pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = credentials('dockerhub-credentials')
        DOCKERHUB_USERNAME    = 'your-dockerhub-username'   // ← CHANGE THIS
        REGISTER_NUMBER       = '2023BCD0023'
        ROLL_NUMBER           = '2023BCD0023'
        FRONTEND_IMAGE        = "${DOCKERHUB_USERNAME}/${REGISTER_NUMBER}_${ROLL_NUMBER}_frontend"
        BACKEND_IMAGE         = "${DOCKERHUB_USERNAME}/${REGISTER_NUMBER}_${ROLL_NUMBER}_backend"
    }

    stages {
        stage('Checkout') {
            steps {
                // Checkout source code from GitHub
                git branch: 'main',
                    url: 'https://github.com/your-username/your-repo.git'   // ← CHANGE THIS
            }
        }

        stage('Build Docker Images') {
            parallel {
                stage('Build Frontend') {
                    steps {
                        dir('frontend') {
                            sh 'docker build -t ${FRONTEND_IMAGE}:latest .'
                        }
                    }
                }
                stage('Build Backend') {
                    steps {
                        dir('backend') {
                            sh 'docker build -t ${BACKEND_IMAGE}:latest .'
                        }
                    }
                }
            }
        }

        stage('Tag Images') {
            steps {
                sh "docker tag ${FRONTEND_IMAGE}:latest ${FRONTEND_IMAGE}:${BUILD_NUMBER}"
                sh "docker tag ${BACKEND_IMAGE}:latest ${BACKEND_IMAGE}:${BUILD_NUMBER}"
            }
        }

        stage('Push to Docker Hub') {
            steps {
                sh 'echo $DOCKERHUB_CREDENTIALS_PSW | docker login -u $DOCKERHUB_CREDENTIALS_USR --password-stdin'
                sh "docker push ${FRONTEND_IMAGE}:latest"
                sh "docker push ${FRONTEND_IMAGE}:${BUILD_NUMBER}"
                sh "docker push ${BACKEND_IMAGE}:latest"
                sh "docker push ${BACKEND_IMAGE}:${BUILD_NUMBER}"
            }
        }
    }

    post {
        always {
            sh 'docker logout'
        }
        success {
            echo '✅ Pipeline completed successfully! Images pushed to Docker Hub.'
        }
        failure {
            echo '❌ Pipeline failed. Check the logs for details.'
        }
    }
}
