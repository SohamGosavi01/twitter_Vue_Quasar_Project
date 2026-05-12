// import firebase from "firebase/app"
// import "firebase/firestore"
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB7a163bzmBMlItvO9Qm4L9unPFIV4Lipw",
  authDomain: "twitter-f1820.firebaseapp.com",
  projectId: "twitter-f1820",
  storageBucket: "twitter-f1820.appspot.com",
  messagingSenderId: "235230177904",
  appId: "1:235230177904:web:1d793050c7ce26f47962b5"
};

firebase.initializeApp(firebaseConfig)

let db = firebase.firestore()
export default db