import { motion } from "framer-motion";

function CitizenStats({

title,
value,
icon,
color

}) {

return (

<motion.div

initial={{
opacity:0,
y:20
}}

animate={{
opacity:1,
y:0
}}

whileHover={{
scale:1.03
}}

className="
bg-white
rounded-3xl
shadow-lg
p-5
md:p-6
flex
justify-between
items-center
"

>

<div>

<p className="text-sm
md:text-base
text-gray-500">

{title}

</p>

<h2 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold mt-3">

{value}

</h2>

</div>

<div

className={`
${color}
w-16
h-16
rounded-2xl
flex
items-center
justify-center
text-white
text-xl
md:text-2xl
lg:text-3xl
`}

>

{icon}

</div>

</motion.div>

);

}

export default CitizenStats;