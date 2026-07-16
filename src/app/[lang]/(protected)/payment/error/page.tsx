import React from "react";

const ErrorPage = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen w-full">
      <h4 className="text-5xl font-bold">Payment Failed</h4>
      <p className="text-xl font-bold">Oops! Something went wrong.</p>
    </div>
  );
};

export default ErrorPage;
