type ContainerProps = {
  children: React.ReactNode;
};

const Container = ({ children }: ContainerProps) => {
  return (
    <div className="max-w-7xl mx-auto p-4 lg:px-6">
      {children}
    </div>
  );
};

export default Container;