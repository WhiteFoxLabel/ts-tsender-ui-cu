"use client"

import  InputField  from "@/components/ui/InputField"
import { useState, useMemo } from "react"
import  { chainsToTSender, erc20Abi, tsenderAbi} from "@/constants"
import { useChainId, useConfig, useConnection, useWriteContract } from 'wagmi'
import { readContract, waitForTransactionReceipt } from "wagmi/actions"
import { calculateTotal } from "@/utils"

export default function AirdropForm() {
    const [tokenAddress, setTokenAddress] = useState("")
    const [recipients, setRecipients] = useState("")
    const [amounts, setAmount] = useState("")
    const  chainId = useChainId()
    const config = useConfig()
    const account = useConnection()
    const total: number = useMemo(() => calculateTotal(amounts), [amounts])
const {data: hash, isPending, writeContractAsync } = useWriteContract()

async function getApprovedAmount(tSenderAddress: string | null): Promise<number>{
    if (!tSenderAddress) {
        alert("No address found, please use a supported chain")
        return 0
}
// read from chain to see if we approved enough tokens
//allowance
const response = await readContract(config,{
    abi: erc20Abi,
    address: tokenAddress as `0x${string}`,
    functionName: "allowance",
    args: [account.address, tSenderAddress as `0x${string}`],
})

//token.allowance(account,tsender)
return Number(response)
}
    async function handleSubmit() {
        const total = calculateTotal(amounts)
       //1a. Already approved, move to step 2
       //1b. approve our tsender contract to send our tokens
       //2. Call the airdrop function on thetsender contract
       //3. wait for transaction to be mined

       const tSenderAddress = chainsToTSender[chainId]["tsender"]
       const approvedAmount = await getApprovedAmount(tSenderAddress)

       if(approvedAmount < total) {
const approvalHash = await writeContractAsync({
    abi: erc20Abi,
    address: tokenAddress as `0x${string}`,
    functionName: "approve",
    args: [tSenderAddress as `0x${string}`, BigInt(total)],
})
const approvalReceipt = await waitForTransactionReceipt(config, {
    hash: approvalHash

})
console.log("Approval confirmed", approvalReceipt)

       }else {

        await writeContractAsync({

            abi: tsenderAbi,

            address: tSenderAddress as `0x${string}`,

            functionName:"airdropERC20",

            args: [
                    tokenAddress,
                    // Comma or new line separated
                    recipients.split(/[,\n]+/).map(addr => addr.trim()).filter(addr => addr !== ''),
                    amounts.split(/[,\n]+/).map(amt => amt.trim()).filter(amt => amt !== ''),
                    BigInt(total),
                ],

                 })
         
       }

    }

    return (
        <div>

<InputField
  label="Token Address"
  placeholder="0x"
  value={tokenAddress}
  onChange={e => setTokenAddress(e.target.value)}
       />
<InputField
  label="Recipients"
  placeholder="0x123456,0x654321"
  value={recipients}
  onChange={e => setRecipients(e.target.value)}
  large= {true}
       />
       <InputField
  label="Amount"
  placeholder="100,200,300,..."
  value={amounts}
  onChange={e => setAmount(e.target.value)}
  large= {true}
       />
       <button onClick={handleSubmit} className="
       rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition
        hover:from-indigo-600 hover:to-purple-700 
       hover:
       shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:
       ring-indigo-500 focus-visible:ring-offset-2 active:scale-[0.98]">

           Send tokens
       </button>
       </div>
    )
}