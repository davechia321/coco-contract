const colors = require("colors");
const { ethers, upgrades } = require("hardhat");
const { saveFiles } = require("../test/utils");

const main = async () => {
	try {
		const [owner, userWallet, userWallet1] = await ethers.getSigners();
		console.log(colors.blue("deployer address:: "), owner.address, userWallet.address, userWallet1.address);

		// Marketplace contract deploying
		console.log(colors.yellow("Marketplace contract deploying"));
		const Factory = await ethers.getContractFactory("Marketplace");
		const marketplace = await upgrades.deployProxy(Factory);
		await marketplace.deployed();
		console.log(colors.green(marketplace.address));

		// Marketplace contract setting admin
		console.log(colors.yellow("Marketplace contract setting admin"));
		const treasuryKey = "0xc5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470";
		const marketplaceKey = "0xc5d24673b7bfad8045d85a4707233c927e7db2dca703c0e0186f500b623ca824";

		//treasury manager
		const treasuryManagerTx = await marketplace.addAdmin(userWallet.address, treasuryKey);
		await treasuryManagerTx.wait()

		//marketplace manager
		const marketplaceManagerTx = await marketplace.addAdmin(userWallet1.address, marketplaceKey);
		await marketplaceManagerTx.wait()

		console.log(colors.green("marketplace contract add admin successed"));

		const saveData = { market: marketplace.address };
		await saveFiles("marketContract.json", JSON.stringify(saveData, undefined, 4));
	} catch (err) {
		console.log(colors.red("createMarketContract_Error:"), err.message);
	}
}

main();