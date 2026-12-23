import type { HeadingWord } from './common';

export const projectsMeta = {
  headingWords: [
    { t: 'Built' },
    { t: '&' },
    { t: 'Deployed', serif: true },
  ] satisfies HeadingWord[],
  viewProjectLabel: 'View Project',
  marqueeItems: [
    'Machine Learning',
    'Deep Learning & PyTorch',
    'Generative AI & LLMs',
    'Data Science & EDA',
    'React & Next.js',
  ],
} as const;

export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  duration: string;
  tech: string[];
  tools: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  modelsAndResults?: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'cnn-rnn-number-classification',
    title: 'CNN vs RNN - MNIST Number Classification',
    type: 'Major Project · Deep Learning',
    role: 'AI & ML Developer',
    duration: 'May 2026',
    tech: ['Python', 'PyTorch', 'Deep Learning', 'CNN', 'RNN', 'Image Classification'],
    tools: ['Python', 'PyTorch', 'TorchVision', 'NumPy', 'Matplotlib', 'Jupyter Notebook'],
    description:
      'A deep learning project comparing Convolutional Neural Networks (CNNs) and Recurrent Neural Networks (RNNs) for handwritten digit recognition on the MNIST dataset using PyTorch.',
    overview:
      'CNN vs RNN Number Classification is a deep learning project developed as part of my learning journey to understand and compare different neural network architectures for image classification. Using the MNIST handwritten digit dataset, I implemented both Convolutional Neural Networks (CNNs) and Recurrent Neural Networks (RNNs) in PyTorch, trained them under similar conditions, and analyzed their performance on the same classification task. The project covers the complete deep learning workflow including data preprocessing, model design, training, evaluation, visualization, and model persistence.',
    architecture:
      'Different deep learning architectures process data in unique ways. While CNNs are specifically designed for image data, RNNs are traditionally used for sequential data. This project explores how both architectures perform on the same handwritten digit classification problem and highlights their strengths and limitations.',
    implementation:
      'Built and trained both CNN and RNN models using PyTorch on the MNIST dataset. The CNN extracts spatial features using convolutional layers, while the RNN treats image rows as sequential inputs. Both models were evaluated using test accuracy, training loss, prediction visualizations, and saved checkpoints to compare their effectiveness for image classification.',
    stats: [
      { value: '60K', label: 'Training images' },
      { value: '10K', label: 'Testing images' },
      { value: '2', label: 'Architectures compared' },
    ],
    myRole: [
      'Implemented CNN architecture using multiple convolutional and max-pooling layers',
      'Implemented multi-layer RNN architecture for sequence-based image classification',
      'Trained and evaluated both models on the MNIST handwritten digit dataset',
      'Processed 60,000 training images and 10,000 testing images',
      'Model training using Adam optimizer and CrossEntropyLoss',
      'Training loss visualization for performance monitoring',
      'Prediction visualization on unseen handwritten digits',
      'Comparative analysis of CNN and RNN performance on the same dataset',
      'Implemented end-to-end deep learning workflow in PyTorch',
      'Well-documented Jupyter Notebook implementation for learning and experimentation',
    ],
    images: [
      '/CNN_RNN-Number-Classification/cover.png',
      '/CNN_RNN-Number-Classification/1.png',
      '/CNN_RNN-Number-Classification/2.png',
      '/CNN_RNN-Number-Classification/3.png',
      '/CNN_RNN-Number-Classification/4.png',
      '/CNN_RNN-Number-Classification/5.png',
      '/CNN_RNN-Number-Classification/6.png',
      '/CNN_RNN-Number-Classification/7.png',
    ],
    hoverImage: '/CNN_RNN-Number-Classification/cover.png',
    github: 'https://github.com/roshanawari/CNN_RNN-Number-Classification',
    liveUrl: '',
  },
  {
    id: 2,
    slug: 'ann-date-fruit-dataset',
    title: 'Date Fruit Classification using ANN',
    type: 'Minor Project · Deep Learning',
    role: 'AI & ML Developer',
    duration: 'May 2026',
    tech: ['Python', 'PyTorch', 'Artificial Neural Network', 'Deep Learning', 'Multi-Class Classification', 'Feature Engineering'],
    tools: ['Python', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    description:
      'A deep learning project that classifies date fruit varieties using an Artificial Neural Network (ANN) built with PyTorch and morphological characteristics extracted from fruit images.',
    overview:
      'Date Fruit Classification using ANN is a deep learning project developed as part of my learning journey to understand multi-class classification using Artificial Neural Networks. The project utilizes morphological features extracted from date fruit images, such as area, perimeter, major axis length, minor axis length, eccentricity, and convex area, to classify different date fruit varieties. Built with PyTorch, the project demonstrates the complete deep learning workflow including data preprocessing, feature scaling, model training, evaluation, visualization, and model persistence.',
    architecture:
      'Date fruit varieties often exhibit similar visual characteristics, making manual identification difficult and time-consuming. An automated classification system can improve quality control, agricultural automation, and food processing by accurately identifying different date varieties based on their morphological features.',
    implementation:
      'Developed a PyTorch-based Artificial Neural Network (ANN) that learns relationships between numerical morphological features and corresponding date fruit varieties. The workflow includes feature standardization, ANN training with backpropagation, multi-class classification, performance evaluation, visualization of training progress, and exporting the trained model for future inference.',
    stats: [
      { value: '92.78%', label: 'Test accuracy' },
      { value: '100', label: 'Training epochs' },
      { value: 'PyTorch', label: 'ANN framework' },
    ],
    myRole: [
      'Implemented a fully connected Artificial Neural Network (ANN) using PyTorch',
      'Multi-class classification of date fruit varieties',
      'Processed morphological features including area, perimeter, major axis length, minor axis length, eccentricity, and convex area',
      'Feature preprocessing and standardization using Scikit-learn',
      'Model training using Adam optimizer and CrossEntropyLoss',
      'Trained the ANN for 100 epochs and achieved 92.78% test accuracy on unseen data',
      'Generated training loss curves and confusion matrix visualization for classification analysis',
      'Saved trained model checkpoints for future inference',
    ],
    images: [
      '/ANN-DateFruit_Dataset/cover.png',
      '/ANN-DateFruit_Dataset/1.png',
      '/ANN-DateFruit_Dataset/2.png',
      '/ANN-DateFruit_Dataset/3.png',
    ],
    hoverImage: '/ANN-DateFruit_Dataset/cover.png',
    github: 'https://github.com/roshanawari/ANN-DateFruit_Dataset',
    liveUrl: '',
  },
  {
    id: 3,
    slug: 'power-forecaster',
    title: 'PowerForecaster - Power Plant Energy Prediction',
    type: 'Major Project · Predictive Analytics',
    role: 'AI & ML Developer',
    duration: 'April 2026',
    tech: ['Python', 'PyTorch', 'Artificial Neural Network', 'Deep Learning', 'Regression Analysis', 'Predictive Analytics'],
    tools: ['Python', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    description:
      'A deep learning-based energy forecasting system that predicts power plant electrical energy output using a PyTorch Artificial Neural Network (ANN) trained on operational and environmental parameters.',
    overview:
      'PowerForecaster is a machine learning and deep learning project developed to predict the electrical energy output (PE) of a power plant using an Artificial Neural Network (ANN). The project utilizes operational parameters such as Ambient Temperature (AT), Exhaust Vacuum (V), Atmospheric Pressure (AP), and Relative Humidity (RH) to estimate energy generation with high accuracy. The trained ANN achieved an impressive R² score of 93.44% on unseen test data.',
    architecture:
      'Power plants often face difficulties in accurately forecasting electrical energy output due to constantly changing environmental and operational conditions. Traditional estimation techniques struggle to model nonlinear relationships between variables such as temperature, pressure, humidity, and vacuum levels, leading to inefficient energy planning and optimization.',
    implementation:
      'Developed a PyTorch-based Artificial Neural Network (ANN) capable of learning complex nonlinear relationships between operational parameters and electrical power output. The system performs preprocessing, feature scaling using StandardScaler, neural network training with backpropagation, and evaluation using multiple regression metrics. The trained model is exported as a reusable .pt file for future inference and deployment.',
    stats: [
      { value: '93.44%', label: 'R² score' },
      { value: '9,568', label: 'Clean samples' },
      { value: 'best_model.pt', label: 'Exported artifact' },
    ],
    myRole: [
      'Deep learning-based energy prediction using Artificial Neural Networks (ANN)',
      'Complete end-to-end machine learning pipeline using PyTorch',
      'Data preprocessing and validation for 9,568 clean dataset samples',
      'Feature scaling using StandardScaler for optimized model convergence',
      'Performance evaluation using MAE, RMSE, MSE, R² Score, and MAPE',
      'Actual vs predicted value visualization and residual analysis',
      'Pre-trained model export using best_model.pt for production-ready inference',
      'Prediction support using custom operational parameter inputs',
    ],
    images: [
      '/PowerForecaster-Power Plant Energy Prediction/cover.png',
      '/PowerForecaster-Power Plant Energy Prediction/1.png',
      '/PowerForecaster-Power Plant Energy Prediction/2.png',
      '/PowerForecaster-Power Plant Energy Prediction/3.png',
      '/PowerForecaster-Power Plant Energy Prediction/4.png',
      '/PowerForecaster-Power Plant Energy Prediction/5.png',
      '/PowerForecaster-Power Plant Energy Prediction/6.png',
    ],
    hoverImage: '/PowerForecaster-Power Plant Energy Prediction/cover.png',
    github: 'https://github.com/roshanawari/PowerForecaster-Power-Plant-Energy-Prediction',
    liveUrl: '',
  },
  {
    id: 4,
    slug: 'smart-cart-clustering',
    title: 'SmartCart Clustering System',
    type: 'Minor Project · Unsupervised Learning',
    role: 'ML Developer',
    duration: 'March 2026',
    tech: ['Python', 'Machine Learning', 'Unsupervised Learning', 'Clustering', 'PCA', 'Scikit-learn'],
    tools: ['Python', 'Pandas', 'Scikit-learn', 'NumPy', 'Matplotlib', 'Seaborn'],
    description:
      'A robust machine learning pipeline designed to segment customers based on historical purchasing patterns and demographics using PCA and Agglomerative Clustering.',
    overview:
      'Understanding customer behavior is crucial for targeted marketing. This project implements an exploratory approach to customer segmentation by clustering users with similar purchasing habits. It handles missing data through median imputation, performs extensive feature engineering (Age, Total_Spending, Tenure), and utilizes Principal Component Analysis (PCA) to reduce high-dimensional data into three significant vectors. The final model uses Agglomerative Clustering with ward linkage to identify four distinct customer segments.',
    architecture:
      'Businesses often struggle to interpret high-dimensional customer data, making it difficult to identify distinct purchasing groups for targeted marketing and personalized engagement.',
    implementation:
      'Developed an unsupervised learning pipeline that chains data preprocessing, dimensionality reduction (PCA), and Agglomerative Clustering. The system evaluates the optimal number of clusters using Silhouette Scores and the Elbow Method, providing a scalable way to label and segment future customer databases.',
    stats: [
      { value: '4', label: 'Customer segments' },
      { value: 'PCA', label: 'Dimensionality reduction' },
      { value: '.pkl', label: 'Serialized artifacts' },
    ],
    myRole: [
      'Automated data cleaning and median imputation for missing values',
      'Extensive feature engineering for tracking spending and tenure metrics',
      'Dimensionality reduction using Principal Component Analysis (PCA)',
      'Unsupervised segmentation using Agglomerative Clustering and K-Means',
      'Silhouette Score and Elbow Method (WCSS) validation for optimal K selection',
      'Serialized model artifacts (.pkl) for seamless future classification',
    ],
    images: [
      '/Smartcard-Clustering-System/cover.png',
      '/Smartcard-Clustering-System/1.png',
      '/Smartcard-Clustering-System/2.png',
      '/Smartcard-Clustering-System/3.png',
      '/Smartcard-Clustering-System/4.png',
      '/Smartcard-Clustering-System/5.png',
      '/Smartcard-Clustering-System/6.png',
      '/Smartcard-Clustering-System/7.png',
      '/Smartcard-Clustering-System/8.png',
      '/Smartcard-Clustering-System/9.png',
      '/Smartcard-Clustering-System/10.png',
    ],
    hoverImage: '/Smartcard-Clustering-System/cover.png',
    github: 'https://github.com/roshanawari/Smartcard-Clustering-System',
    liveUrl: '',
  },
  {
    id: 5,
    slug: 'health-risk-ml-classifier',
    title: 'Novagen Health Prediction',
    type: 'Minor Project · Classification',
    role: 'ML Developer',
    duration: 'March 2026',
    tech: ['Python', 'Machine Learning', 'Classification', 'Scikit-learn', 'Data Analysis', 'Gradient Boosting'],
    tools: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    description:
      'A machine learning project that predicts health outcomes using multiple classification algorithms, with Gradient Boosting achieving 95.5% accuracy.',
    overview:
      'Novagen Health Prediction is a complete machine learning workflow developed to evaluate patient health indicators and predict specific target outcomes. The project tests ten different classification algorithms, including linear models, tree-based models, boosting, and ensemble methods. Among all experiments, the Gradient Boosting Classifier achieved the strongest performance with 95.5% accuracy, followed closely by a Stacking Classifier (95.3%).',
    architecture:
      'Building reliable predictive models for healthcare risk assessment is challenging due to the need for high accuracy, the complexity of clinical indicators, and the requirement to compare multiple modeling approaches.',
    implementation:
      'Developed a comprehensive machine learning classification pipeline. The solution involves loading a structured clinical dataset, performing feature extraction and standardizing data using StandardScaler. Ten models were trained and cross-evaluated using an 80/20 train-test split. The best performer, a Gradient Boosting Classifier, was fine-tuned to achieve 95.5% accuracy.',
    stats: [
      { value: '95.5%', label: 'Gradient Boosting acc.' },
      { value: '10', label: 'Models compared' },
      { value: '95.3%', label: 'Stacking classifier' },
    ],
    myRole: [
      'Comparative analysis of 10 machine learning classification models',
      'End-to-end data processing and scaling pipeline using StandardScaler',
      'Implementation of diverse model types: Linear, Tree-Based, Boosting, and Ensemble',
      'High-performance Gradient Boosting model achieving 95.5% accuracy',
      'Trained model and scaler serialization to portable .pkl files',
      'Detailed performance reporting including accuracy, precision, recall, and F1-score',
    ],
    images: [
      '/HealthRisk ML Classifier/cover.png',
      '/HealthRisk ML Classifier/1.png',
      '/HealthRisk ML Classifier/2.png',
      '/HealthRisk ML Classifier/3.png',
      '/HealthRisk ML Classifier/4.png',
      '/HealthRisk ML Classifier/5.png',
      '/HealthRisk ML Classifier/6.png',
      '/HealthRisk ML Classifier/7.png',
      '/HealthRisk ML Classifier/8.png',
      '/HealthRisk ML Classifier/9.png',
      '/HealthRisk ML Classifier/10.png',
      '/HealthRisk ML Classifier/11.png',
    ],
    hoverImage: '/HealthRisk ML Classifier/cover.png',
    github: 'https://github.com/roshanawari/HealthRisk-ML-Classifier',
    liveUrl: '',
  },
  {
    id: 6,
    slug: 'next-step-ai',
    title: 'AI Interview Coach',
    type: 'Major Project · Full-Stack AI',
    role: 'Full-Stack AI Developer',
    duration: 'Dec 2025 - March 2026',
    tech: ['React', 'Next.js', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'AI/NLP', 'Speech-to-Text'],
    tools: ['React', 'Next.js', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'Vapi.ai', 'OpenAI'],
    description:
      'A full-stack AI-powered interview preparation platform that simulates real interview scenarios and provides real-time, data-driven feedback to help candidates improve their performance.',
    overview:
      'AI Interview Coach is a comprehensive full-stack application designed to help job seekers practice interviews in a realistic environment. The platform conducts AI-driven mock interviews using voice-based interaction, performs real-time speech-to-text transcription, evaluates responses against industry standards, and generates structured feedback reports. It analyzes communication clarity, technical correctness, confidence, and sentiment across multiple interview domains.',
    architecture:
      'Many job seekers struggle with interview preparation due to the lack of realistic mock interviews and actionable feedback. Traditional preparation methods such as self-practice or peer interviews fail to provide unbiased evaluation, detailed performance metrics, and consistent improvement tracking.',
    implementation:
      'Developed an AI-driven interview coaching platform that simulates real interview environments through voice-based interaction. The system automatically generates industry-specific questions, transcribes user responses in real time, evaluates answers using AI models, and provides structured feedback with scores, insights, and improvement suggestions.',
    stats: [
      { value: 'Real-time', label: 'Voice transcription' },
      { value: 'AI/NLP', label: 'Response scoring' },
      { value: 'Multi', label: 'Interview domains' },
    ],
    myRole: [
      'Real-time voice-to-text transcription using AI speech recognition',
      'AI-powered response evaluation based on technical accuracy, clarity, and confidence',
      'Dynamic industry-specific and role-based interview question generation',
      'Detailed performance reports with scores, strengths, weaknesses, and improvement recommendations',
      'Support for multiple interview domains such as technical, behavioral, and HR rounds',
      'User interview history tracking for long-term progress analysis',
    ],
    images: [
      '/NextStepAI/p.jpg',
      '/NextStepAI/ss1.png',
      '/NextStepAI/ss2.png',
      '/NextStepAI/ss3.png',
      '/NextStepAI/ss4.png',
      '/NextStepAI/ss5.png',
      '/NextStepAI/ss6.png',
      '/NextStepAI/ss7.png',
      '/NextStepAI/ss8.png',
      '/NextStepAI/ss9.png',
      '/NextStepAI/ss10.png',
      '/NextStepAI/ss11.png',
    ],
    hoverImage: '/NextStepAI/p.jpg',
    github: 'https://github.com/roshanawari/NextStepAI',
    liveUrl: '',
  },
  {
    id: 7,
    slug: 'loan-sense',
    title: 'LoanSense – Loan Approval Predictor',
    type: 'Minor Project · ML Web App',
    role: 'ML Developer',
    duration: 'Dec 2025 - Jan 2026',
    tech: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit'],
    tools: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit'],
    description:
      'End-to-end machine learning system that predicts loan approval eligibility using applicant financial and demographic data.',
    overview:
      'LoanSense is an end-to-end machine learning web application that predicts whether a loan will be approved based on applicant financial and demographic details such as income, credit score, DTI ratio, savings, collateral value, loan amount, dependents, and existing loans. The project integrates trained classification models with a Streamlit-based web interface for real-time predictions.',
    architecture:
      'Traditional loan approval processes rely heavily on manual evaluation, which is time-consuming, inconsistent, and prone to human bias, leading to delays and inefficient decision-making.',
    implementation:
      'Developed a machine learning-based loan approval predictor that automatically evaluates applicant data using trained classification models, enabling faster, more consistent, and data-driven loan approval decisions.',
    stats: [
      { value: '86.5%', label: 'LogReg accuracy' },
      { value: '0.77', label: 'Best F1-score' },
      { value: 'Streamlit', label: 'Interactive UI' },
    ],
    modelsAndResults: [
      'Logistic Regression – Accuracy: 86.5%, F1-score: 0.77',
      'Naive Bayes (GaussianNB) – Accuracy: 86.5%, F1-score: 0.76',
      'KNN – Accuracy: 76%, F1-score: 0.57',
    ],
    myRole: [
      'Interactive Streamlit-based web application for real-time loan approval prediction',
      'Feature scaling for improved model performance',
      'Compared Logistic Regression (86.5%, F1: 0.77), GaussianNB (86.5%, F1: 0.76), and KNN (76%, F1: 0.57)',
      'User-friendly interface supporting multiple applicant financial parameters',
    ],
    images: [
      '/LoanSense/p.png',
      '/LoanSense/ss1.png',
      '/LoanSense/ss2.png',
      '/LoanSense/ss3.png',
    ],
    hoverImage: '/LoanSense/p.png',
    github: 'https://github.com/roshanawari/LoanSense_loan_approval_predictor',
    liveUrl: '',
  },
  {
    id: 8,
    slug: 'student-habits-analysis',
    title: 'Student Habits & Performance Analysis',
    type: 'Minor Project · EDA',
    role: 'Data Analyst',
    duration: 'Nov 2025',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    description:
      'Exploratory data analysis project to understand how student daily habits affect academic performance.',
    overview:
      'This project is an exploratory data analysis (EDA) focused study on student habits and their impact on exam performance. It analyzes real-world student data to understand how factors such as study hours, attendance, sleep duration, and screen time influence academic outcomes. The main goal was to deeply understand the data, identify meaningful patterns, and communicate insights through clear visualizations.',
    architecture:
      'Students often struggle to understand how their daily habits influence academic performance. Without data-driven insights, it is difficult to identify which habits positively or negatively affect exam results.',
    implementation:
      'Performed detailed exploratory data analysis using Python to study relationships between student habits and exam scores. Used statistical summaries and visualizations to uncover patterns and provide clear insights that help understand performance trends.',
    stats: [
      { value: '9+', label: 'Visualizations' },
      { value: 'EDA', label: 'Statistical study' },
      { value: 'Seaborn', label: 'Plot library' },
    ],
    myRole: [
      'Data loading, cleaning, and exploration using Pandas and NumPy',
      'Exploratory Data Analysis (EDA) to identify trends and relationships',
      'Created histograms, scatter plots, heatmaps, violin plots, and pie charts',
      'Insight interpretation for every visualization',
    ],
    images: [
      '/StudentAnalysis/p.png',
      '/StudentAnalysis/attendance_vs_exam_score.png',
      '/StudentAnalysis/daily_time_allocation.png',
      '/StudentAnalysis/exam_score_distribution_by_risk_group.png',
      '/StudentAnalysis/extracurricular_vs_mental_health_violin.png',
      '/StudentAnalysis/internet_quality_vs_exam_score.png',
      '/StudentAnalysis/mental_health_study_vs_exam_score.png',
      '/StudentAnalysis/mental_health_vs_exam_score.png',
      '/StudentAnalysis/screen_time_distribution.png',
      '/StudentAnalysis/study_hours_vs_exam_score.png',
    ],
    hoverImage: '/StudentAnalysis/p.png',
    github: 'https://github.com/roshanawari/Student_Habits_Performance_Analysis',
    liveUrl: '',
  },
  {
    id: 9,
    slug: 'arogyabot',
    title: 'ArogyaBot – Multilingual AI Ayurveda Wellness Chatbot',
    type: 'Minor Project · Generative AI',
    role: 'Full-Stack AI Developer',
    duration: 'August 2025 - October 2025',
    tech: ['React (TypeScript)', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase Edge Functions', 'Speech-to-Text Integration', 'Multilingual AI Processing'],
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'Speech-to-Text API', 'AI Language Models', 'Node.js', 'npm', 'Git'],
    description:
      'An AI-powered, multilingual wellness chatbot offering Ayurveda-based holistic health guidance with auto language detection and voice input support.',
    overview:
      'ArogyaBot is a full-stack AI wellness chatbot designed to provide Ayurveda and holistic health guidance through an interactive, real-time chat interface. The system supports multiple languages, automatically detects the user’s language, and allows users to interact using both text and voice input. Built using React, TypeScript, and Vite on the frontend and Supabase Edge Functions on the backend.',
    architecture:
      'Reliable Ayurvedic wellness information is often inaccessible to non-English speakers, and many users struggle with text-based interfaces due to language or literacy barriers.',
    implementation:
      'ArogyaBot provides a multilingual AI chatbot that automatically detects the user’s language and responds accordingly. Users can interact via text or voice, with speech converted to text before being processed by AI through Supabase Edge Functions, ensuring real-time and scalable communication.',
    stats: [
      { value: 'Live', label: 'Deployed app' },
      { value: 'Voice', label: 'Speech-to-text input' },
      { value: 'Auto', label: 'Language detection' },
    ],
    myRole: [
      'AI-powered Ayurveda wellness chatbot with multilingual language support',
      'Automatic language detection and voice input using speech-to-text',
      'Real-time chat interaction with responsive modern UI',
      'Cloud backend integration using Supabase Edge Functions',
      'Scalable modular architecture',
    ],
    images: [
      '/ArogyaBot/p.png',
      '/ArogyaBot/ss1.png',
      '/ArogyaBot/ss2.png',
      '/ArogyaBot/ss3.png',
    ],
    hoverImage: '/ArogyaBot/p.png',
    github: 'https://github.com/roshanawari/ArogyaBot',
    liveUrl: 'https://wellness-vaani-ai.lovable.app',
  },
  {
    id: 10,
    slug: 'e-samadhan',
    title: 'e-SAMADHAN – E-Governance Grievance Redressal Portal',
    type: 'Minor Project · Web Platform',
    role: 'Full-Stack Developer',
    duration: 'July 2025',
    tech: ['Frontend Development', 'Backend Development', 'Authentication', 'Database Management', 'Role-Based Access Control'],
    tools: ['HTML', 'CSS', 'JavaScript', 'Backend Framework', 'Database', 'Authentication System'],
    description:
      'A full-stack e-governance web application that allows citizens to submit, track, and manage public grievances digitally with transparent status tracking.',
    overview:
      'e-SAMADHAN is a full-stack e-governance grievance redressal portal designed to streamline communication between citizens and government departments. The platform enables users to register and log in securely, submit grievances with category, department, description, and file attachments, and track grievance status through a centralized dashboard.',
    architecture:
      'Traditional grievance redressal systems are often manual, slow, and lack transparency, causing delays, poor communication, and frustration among citizens. There is no centralized digital platform for citizens to easily submit complaints, track progress, and receive timely updates.',
    implementation:
      'Developed a centralized e-governance grievance portal that allows citizens to digitally submit complaints, attach supporting evidence, monitor grievance status in real time, and receive notifications. The system provides dashboards, role-based access, and structured workflows.',
    stats: [
      { value: 'RBAC', label: 'Citizen & official roles' },
      { value: '4-Step', label: 'Status lifecycle' },
      { value: 'Real-time', label: 'Grievance tracking' },
    ],
    myRole: [
      'User authentication with secure login and registration',
      'Citizen dashboard displaying grievance statistics and resolution rate',
      'Grievance submission with category, department selection, description, and file attachment',
      'Real-time grievance status tracking (Submitted, In Review, Escalated, Resolved)',
      'My Grievances section with detailed history and notification system',
      'Role-based interface for citizens and officials',
    ],
    images: [
      '/E-Samadhan/p.jpg',
      '/E-Samadhan/ss1.png',
      '/E-Samadhan/ss2.png',
      '/E-Samadhan/ss3.png',
      '/E-Samadhan/ss4.png',
      '/E-Samadhan/ss5.png',
    ],
    hoverImage: '/E-Samadhan/p.jpg',
    github: '',
    liveUrl: '',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
