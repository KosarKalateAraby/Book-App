function Layout({ children }) {
  return (
    <>
      <header className="flex items-center justify-between px-2.5 py-5 mt-20 rounded-xl bg-[#303030]">
        <h1>Book App</h1>
        <p>
          <a
            href="https://botostart.ir"
            className="no-underline text-[#6552f4] font-semibold text-xl"
          >
            BotoStart
          </a>{" "}
          | React.js Full Course
        </p>
      </header>
      {children}
      <footer className="text-center bg-[#303030] p-5 mt-5 rounded-xl">
        <p>Developed by Kosar.K by ❤</p>
      </footer>
    </>
  );
}

export default Layout;
