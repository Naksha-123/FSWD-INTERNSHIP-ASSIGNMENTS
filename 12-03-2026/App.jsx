import SignupForm from './SignupForm';

function App() {
  return <SignupForm />;
}

import { Routes, Route } from 'react-router-dom';
import SignupForm from './SignupForm';

function App() {
  return (
    <Routes>
      <Route path="/signup" element={<SignupForm />} />
      {/* other routes */}
    </Routes>
  );
}