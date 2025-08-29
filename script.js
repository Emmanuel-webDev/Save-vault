const contractAddress = "0x95a68aD0F435a9C7dd95e2fc8efE2FC43b725876";
const abi = [
	{
		"inputs": [],
		"name": "fund",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "withdraw",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "balances",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getInfo",
		"outputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "addy",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "amount",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "createdAt",
						"type": "uint256"
					}
				],
				"internalType": "struct Onchainsaving.Savers[]",
				"name": "",
				"type": "tuple[]"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "mininWei",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "saversInfo",
		"outputs": [
			{
				"internalType": "address",
				"name": "addy",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "createdAt",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalDeposited",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]

let provider = new ethers.providers.Web3Provider(window.ethereum);
let signer = provider.getSigner();
let contract;


window.addEventListener("load", async () => {
    await checkWalletConnection();
});

//async function to get total vault balance

async function getVaultBalance() {

try {

	//Vault total balance
     const vaultBal = await provider.getBalance(contractAddress);
	 document.getElementById("totalVaultBal").innerText = `Total Vault Balance: ${ethers.utils.formatEther(vaultBal)} $ETH`

	}catch(err) {
	   document.getElementById("totalVaultBal").innerText = `Total Vault Balance: Error Fetching $ETH Balance`
	}

}

await getVaultBalance();


async function checkWalletConnection() {
    if (typeof window.ethereum !== "undefined") {
               document.getElementById("vaultBal").innerText = `Your deposit is: 0 ETH`
      }
    }


document.getElementById("connectBtn").onclick = async function () {
  if (window.ethereum) {
    await provider.send("eth_requestAccounts", []);
    //signer = provider.getSigner();
    const address = await signer.getAddress();
	document.getElementById("connectBtn").style.display = "none";
    document.getElementById("walletAddress").innerText = `Connected: ${address}`;


     const bal = await provider.getBalance(address);
     const EthBal = ethers.utils.formatEther(bal);
     document.getElementById('bal').innerHTML = `<b>Wallet Balance:</b> ${EthBal} $ETH`

    contract = new ethers.Contract(contractAddress, abi, signer);

     //uservault balance
    const info = await contract.balances(address)
    document.getElementById("vaultBal").innerHTML = `<b>Your deposit is: </b> ${ethers.utils.formatEther(info)} $ETH`

 
} else {
    alert("Install MetaMask");
  }
};

document.getElementById("depositBtn").onclick = async function () {
  const ethAmount = document.getElementById("ethAmount").value.trim();
  if (!ethAmount) return alert("Enter a value");

  const tx = await contract.fund({ value: ethAmount });
  await tx.wait();
  alert("Deposited successfully!");

  //update wallet balance
     const address = await signer.getAddress();
     const bal = await provider.getBalance(address);
     const EthBal = ethers.utils.formatEther(bal);
     document.getElementById('bal').innerHTML = `<b>Wallet Balance:</b> ${EthBal} $ETH`

 //Update vault balance
    const userAddress = await signer.getAddress();
    const info = await contract.balances(userAddress);
    document.getElementById("vaultBal").innerText = `Your deposit is: ${ethers.utils.formatEther(info)} $ETH`

	await getVaultBalance();
};

document.getElementById("withdrawBtn").onclick = async function () {
  try {
    const tx = await contract.withdraw({
		gasLimit: 300000
	});
    await tx.wait();
    alert("Withdrawn successfully!");
  } catch (err) {
    alert("Withdrawal failed: " + err.message);
  }

  //update wallet balance
     const address = await signer.getAddress();
     const bal = await provider.getBalance(address);
     const EthBal = ethers.utils.formatEther(bal);
     document.getElementById('bal').innerHTML = `<b>Wallet Balance:</b> ${EthBal} $ETH`


  //Update vault balance
    const userAddress = await signer.getAddress();
    const info = await contract.balances(userAddress);
    document.getElementById("vaultBal").innerText = `Your deposit is: ${info}`

	await getVaultBalance();
};







