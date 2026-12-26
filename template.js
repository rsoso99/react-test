const Navbar = () => {
  return (
    <nav className="navbar navbar-expand navbar-light bg-light">
      <div className="container">
        <a className="navbar-brand" href="index.html">Navbar</a>
        <div className="navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link" href="index.html">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="press.html">Press</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

const Sidebar = () => {
  return (
    <div className="d-none d-md-block col-md-3">
      <div className="border border-primary py-4 px-3">
        Sidebar
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="border-top py-3">
      <div className="container">Template Demo © 2019</div>
    </footer>
  );
};

const Template = (props) => {
  return (
    <React.Fragment>
      <Navbar />
      <main className="container py-4 page-content">
        <div className="row">
          <div className="col-12 col-md-9">
            {props.children}
          </div>
          <Sidebar />
        </div>
      </main>
      <Footer />
    </React.Fragment>
  );
};
