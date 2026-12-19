import { Outlet } from "react-router-dom";

const HomeLayout = () => {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Home</h1>
          <p className="text-slate-600">Welcome to the home layout.</p>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default HomeLayout;
