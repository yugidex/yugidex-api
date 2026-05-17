import { YugidexClient } from '../src/index';

async function main() {
  const client = new YugidexClient();

  // In a real frontend, you would prompt the user to sign a message via Phantom
  // client.setAuthSignature('signed_base58_string_here');

  try {
    const player = await client.getPlayer('YourWalletAddressHere...');
    console.log(`Player ELO: ${player.elo}`);
    console.log(`Deficit Status: ${player.deficit_active ? 'Locked out' : 'Clear'}`);

    if (!player.deficit_active) {
      console.log('Ready to queue for battle!');
    }
  } catch (error) {
    console.error('Failed to fetch player data', error);
  }
}

main();
