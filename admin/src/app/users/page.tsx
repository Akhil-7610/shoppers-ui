import { User,columns } from "./columns";
import { DataTable } from "./data-table";

const getData = async (): Promise<User[]> => {
  return [
    {
      id: "1",
      avatar: "/users/1.png",
      fullName: "John Doe",
      email: "johndoe@gmail.com",
      status: "active",
    },
    {
      id: "2",
      avatar: "/users/2.png",
      fullName: "Jane Doe",
      email: "janedoe@gmail.com",
      status: "active",
    },
    {
      id: "3",
      avatar: "/users/3.png",
      fullName: "Mike Galloway",
      email: "mikegalloway@gmail.com",
      status: "inactive",
    },
    {
      id: "4",
      avatar: "/users/4.png",
      fullName: "Minerva Robinson",
      email: "minerbarobinson@gmail.com",
      status: "active",
    },
    {
      id: "5",
      avatar: "/users/5.png",
      fullName: "Mable Clayton",
      email: "mableclayton@gmail.com",
      status: "active",
    },
  ];
};

const UsersPage = async () => {
  const data = await getData();
  return (
    <div className="">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable columns={columns} data={data}/>
    </div>
  );
};

export default UsersPage;
