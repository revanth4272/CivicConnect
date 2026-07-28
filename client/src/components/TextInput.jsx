function TextInput({

className="",

...props

}){

return(

<input

{...props}

className={`
w-full
border
border-[#DCE7DC]
rounded-xl
px-4
py-3
bg-white
focus:border-[#4F8A5B]
${className}
`}

/>

);

}

export default TextInput;