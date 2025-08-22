import React from 'react';
import AuthForm from '../components/AuthForm';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Login = () => (
  <>
    <Navbar />
    <main className="p-8">
      <AuthForm isLogin={true} onSubmit={data => console.log(data)} />
    </main>
    <Footer />
  </>
);

export default Login;
