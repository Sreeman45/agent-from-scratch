import { google } from '@ai-sdk/google';
import { generateText, ModelMessage } from 'ai';
import dotenv from 'dotenv'
import readline from 'readline'
dotenv.config()
const rl: readline.Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
const input=(question:string)=>{
    return new Promise((resolve,reject)=>{
        rl.question(question,function(answer){
            resolve(answer)
        })
    })
}
const messages:ModelMessage[]=[]
async function main(){
   while(true){
    const query = await input("Enter your query:") as string;
    messages.push({
        role:'user',
        content:query
    })
    const {text}=await generateText({
        model:google('gemini-2.5-flash-lite'),
        messages,
        system:`you are a chartered accountant helping people to resolve their tax,financial related question.if any query is out of your range just return this response response:not in my range `,
        
    })
    messages.push({role:'assistant',content:text})
    console.log(messages)
}
}
main()

