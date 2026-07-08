import Header from "./_components/Header";
import UsersContainer from "./_components/UsersContainer";

export default function Page() {
  return (
    <div className="p-5 starting:opacity-0 opacity-100 transition-opacity duration-500">
      <Header />
      <UsersContainer />
    </div>
  );
}
