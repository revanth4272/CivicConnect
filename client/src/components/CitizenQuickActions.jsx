import { Link } from "react-router-dom";

import {
  FaPlusCircle,
  FaClipboardList,
  FaUsers,
  FaDonate
} from "react-icons/fa";

const actions = [

  {
    title: "Report Issue",
    icon: <FaPlusCircle />,
    color: "bg-green-500",
    link: "/create-complaint"
  },

  {
    title: "My Complaints",
    icon: <FaClipboardList />,
    color: "bg-blue-500",
    link: "/complaints"
  },

  {
    title: "Community",
    icon: <FaUsers />,
    color: "bg-purple-500",
    link: "/community-issues"
  },

  {
    title: "Donations",
    icon: <FaDonate />,
    color: "bg-pink-500",
    link: "/Donations"
  }

];

function CitizenQuickActions() {

  return (

<div className="grid md:grid-cols-4 gap-6">

{

actions.map(action=>(

<Link

key={action.title}

to={action.link}

className="
bg-white
rounded-3xl
shadow-md
hover:shadow-xl
transition
p-5
md:p-6
flex
flex-col
items-center
gap-4
"

>

<div

className={`
${action.color}
w-16
h-16
rounded-2xl
text-white
flex
items-center
justify-center
text-xl
md:text-2xl
lg:text-3xl
`}

>

{action.icon}

</div>

<h3 className="font-semibold">

{action.title}

</h3>

</Link>

))

}

</div>

  );

}

import { memo } from "react";

export default memo(CitizenQuickActions);