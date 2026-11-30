import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "customer-churn-prediction",
    title: "Customer Churn Prediction Engine",
    description:
      "Built a churn classifier with ensemble methods and addressed class imbalance using SMOTEENN.",
    longDescription:
      "Used SMOTEENN to address class imbalance, PCA for dimensionality reduction, and decision tree and random forest models to predict churn.",
    tags: ["Scikit-learn", "Random Forest", "SMOTEENN", "PCA", "Python", "Data Science"],
    impact: "Class imbalance and feature selection",
    featured: true,
    gradient: "from-cyan-600/20 via-blue-600/10 to-teal-600/20",
  },
  {
    id: "traffic-sign-detection",
    title: "Traffic Sign Detection System",
    description:
      "Built a real-time traffic sign classifier using OpenCV for preprocessing and TensorFlow for recognition.",
    longDescription:
      "Used OpenCV to prepare frames for TensorFlow inference, with preprocessing aimed at varying lighting and partial occlusion.",
    tags: ["TensorFlow", "OpenCV", "Computer Vision", "Deep Learning", "Python"],
    impact: "Frame preprocessing and real-time inference",
    featured: true,
    gradient: "from-fuchsia-600/20 via-pink-600/10 to-rose-600/20",
  },
];
