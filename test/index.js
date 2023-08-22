const { ethers, upgrades } = require("hardhat");
var owner, userWallet, userWallet1;


describe("marketplace", function () {
    it("Create account", async function () {
        [owner, userWallet, userWallet1] = await ethers.getSigners();
        console.log("deployer address:: ", owner.address, userWallet.address, userWallet1.address);
    });

    // it("deploy", async () => {
    //     const Factory = await ethers.getContractFactory("Marketplace");
    //     marketplace = await upgrades.deployProxy(Factory);
    //     await marketplace.deployed();
    //     console.log(marketplace.address);
    // })

    // it("add admin", async () => {
    //     //treasury manager
    //     var tx = await marketplace.addAdmin(userWallet.address, "0xc5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470");
    //     await tx.wait()
    //     //marketplace manager
    //     var tx = await marketplace.addAdmin(userWallet1.address, "0xc5d24673b7bfad8045d85a4707233c927e7db2dca703c0e0186f500b623ca824");
    //     await tx.wait()
    // })

    it("token-create", async () => {
        const USDT = await ethers.getContractFactory("Token");
        const usdt = await USDT.deploy(10000000000000)

        await usdt.deployed();
        console.log(usdt.address)
    })
});


// (async () => {
//     const provider =  new ethers.providers.JsonRpcProvider("https://goerli-rollup.arbitrum.io/rpc");
//     const txReceipt = await provider.getTransactionReceipt("0x3084482061cdc6ae24369e58a9088a2ee44c52b3f64d97dc3acfcb325f74e688")
//     // console.log(txReceipt)
//     txReceipt.logs?.map((log) => {
//         if(log.data !== "0x") {
//             const _interface = new ethers.utils.Interface(Abis.abi)
//             const event = _interface.parseLog(log)
//             console.log(event.name)
//         }
//     })

//     // const Factory = await ethers.getContractFactory("Marketplace");
//     // marketplace = await Factory.deploy();
//     // await marketplace.deployed();
//     // console.log(marketplace.address);
//     //treasury admin
//     // var tx = await marketplace.addAdmin("0xf71dB8060CDd46f20FA25c68Af19E79ee9D19f78", "0xc5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470");
//     // await tx.wait()
//     // //marketplace manager
//     // var tx = await marketplace.addAdmin("0x841249fa6B988684403CDa663e127282eb136CBE", "0xc5d24673b7bfad8045d85a4707233c927e7db2dca703c0e0186f500b623ca824");
//     // await tx.wait()
// })()