import {useState, useEffect} from 'react'
import {ethers} from 'ethers'

export default function Balance({walletAddress}){
    const [walletBalance, setWalletBalance] = useState(null)
    
    async function getBalance(){

        const provider = new ethers.BrowserProvider(window.ethereum)
        const balance = await provider.getBalance(walletAddress)

        setWalletBalance(ethers.formatEther(balance))
    }



    useEffect(()=> {
        if (walletAddress) {
            getBalance()
        }
    }, [walletAddress])

    return(
        <p>
            {walletBalance ? 
            `Balance is: ${parseFloat(walletBalance).toFixed(4)} ETH`:
            'Balanace not loaded'
            }
        </p>

    )
}