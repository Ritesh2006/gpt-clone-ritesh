import React from 'react'

export const ChatMessage = ({message}) => {
    console.log("===>",message.role)
  return (

    <div className={`bg-grey-500 w-fit px-5 py-2 text-lg rounded-full my-2
    ${message.role==="user"? "ml-auto justify-end bg-gray-500 text-white": "justify -start bg-white text-black"}`}>
        {message.text}
    </div>
  )
}
export default ChatMessage