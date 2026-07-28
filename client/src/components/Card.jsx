function Card({children,className=""}){

return(

<div
className={`
bg-white
rounded-2xl
border
border-[#E3ECE3]
shadow-sm
${className}
`}
>

{children}

</div>

);

}

export default Card;