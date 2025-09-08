const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="d-flex justify-content-between align-items-center p-3 bg-light">
      <div className="d-flex gap-2">
        <button className="btn btn-outline-primary">🍕 Home</button>
        {token ? (
          <>
            <button className="btn btn-outline-success">🔓 Profile</button>
            <button className="btn btn-outline-danger">🔒 Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-outline-secondary">🔐 Login</button>
            <button className="btn btn-outline-secondary">🔐 Register</button>
          </>
        )}
      </div>
      <div>
        <button className="btn btn-outline-dark">
          🛒 Total: ${total.toLocaleString()}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
