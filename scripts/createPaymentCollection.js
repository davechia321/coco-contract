const colors = require("colors");
const { ethers, upgrades } = require("hardhat");
const { saveFiles } = require("../test/utils");

const main = async () => {
	try {
		const [owner, userWallet, userWallet1] = await ethers.getSigners();
		console.log(colors.blue("deployer address:: "), owner.address, userWallet.address, userWallet1.address);

		// NFT payment collection deploying
		console.log(colors.yellow("NFT payment collection deploying"));
		const Factory = await ethers.getContractFactory("NFT");
		const nftCollection = await Factory.deploy("Payment Collection", "$InvoiceNFT");
		await nftCollection.deployed();
		console.log(colors.green(nftCollection.address));

		const saveData = { NFTcollection: nftCollection.address };
		await saveFiles("nftCollection.json", JSON.stringify(saveData, undefined, 4));
	} catch (err) {
		console.log(colors.red("createMarketContract_Error:"), err.message);
	}
}

main();