const Header = () => {
  return (
    <header
      className="text-white text-center d-flex flex-column justify-content-center align-items-center"
      style={{
        backgroundImage: 'url(/Header.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '350px',
        width: '100%',
      }}
    >
      <h1 className="fw-bold display-4">¡Pizzería Mamma Mía!</h1>
      <p className="lead">¡Tenemos las mejores pizzas que podrás encontrar!</p>
    </header>
  );
};

export default Header;
