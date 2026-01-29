const ErrorSection = ({message}: {message: string}) => {
  return (
    <section className="container mx-auto px-3 py-10 text-center text-red-500">
      <p>{message}</p>
    </section>
  );
};

export default ErrorSection;