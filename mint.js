const {
  Connection,
  clusterApiUrl,
  Keypair,
  PublicKey,
} = require("@solana/web3.js");
const {
  createMint,
  getOrCreateAssociatedTokenAccount,
  mintTo,
} = require("@solana/spl-token");
const fs = require("fs");

(async () => {
  const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
  const secret = JSON.parse(fs.readFileSync(
    `${process.env.HOME}/.config/solana/devnet.json`
  ));
  const payer = Keypair.fromSecretKey(new Uint8Array(secret));

  console.log("Wallet:", payer.publicKey.toBase58());

  // Create Token Mint ---------------------------------
  const mint = await createMint(
    connection,
    payer,
    payer.publicKey,
    payer.publicKey,
    9 // decimals
  );

  console.log("✅ Token Mint Created!");
  console.log("Mint Address:", mint.toBase58());

  // Create Associated Token Account -------------------
  const tokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    payer,
    mint,
    payer.publicKey
  );

  console.log("Token Account:", tokenAccount.address.toBase58());

  // Mint 1,000 tokens --------------------------------
  const signature = await mintTo(
    connection,
    payer,
    mint,
    tokenAccount.address,
    payer.publicKey,
    1000 * 10 ** 9
  );

  console.log("✅ Mint Tx Signature:", signature);
})();
