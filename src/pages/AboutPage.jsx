export const AboutPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-surface-50 p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl p-10 shadow-sm border border-surface-200 text-center">
        <h1 className="text-4xl font-bold text-surface-900 mb-6">About Us</h1>
        <p className="text-lg text-surface-600 leading-relaxed mb-6">
          Welcome to SwiftCart! We are dedicated to providing the best online shopping experience. Our mission is to deliver high-quality products ranging from the latest electronics to trending fashion items, all with a seamless and intuitive user experience.
        </p>
        <p className="text-lg text-surface-600 leading-relaxed">
          Built with passion, using modern web technologies like React, Tailwind CSS, and Zustand. Thank you for choosing us!
        </p>
      </div>
    </div>
  );
};
