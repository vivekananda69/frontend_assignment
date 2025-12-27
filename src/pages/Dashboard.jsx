import Header from "../components/Header";
import RevenueRow from "../components/RevenueRow";
import PlatformCards from "../components/PlatformCards";
import DealsChart from "../components/DealsChart";
import SalesTable from "../components/SalesTable";
import SalesDynamic from "../components/SalesDynamic";


const Dashboard = () => {
  return (
    <main className="flex-1 p-6">
      <div className="bg-white h-full rounded-3xl p-6 overflow-y-auto">
        <Header />
        <RevenueRow />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <PlatformCards />
            <DealsChart />
          </div>

          <SalesTable />
          
        </div>
        <div className="col-span-3">
         <SalesDynamic />
        </div>

      </div>
    </main>
  );
};

export default Dashboard;
