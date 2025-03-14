import Posts from "./_components/Posts";
import BuyCredit from "./_components/buy-credit";
import CreatePost from "./_components/create-post";

export default function DashboardPage() {
  return (
    <div>
      <Posts />

      <BuyCredit />
      <CreatePost />
    </div>
  );
}
