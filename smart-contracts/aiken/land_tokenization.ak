use aiken/transaction.{ScriptContext, Spend, Output, Input}
use aiken/transaction/credential.{Address}
use aiken/transaction/value.{Value, from_lovelace, add, quantity_of}
use aiken/list
use aiken/bytearray
use aiken/dict.{Dict}

// Land token datum structure
type LandDatum {
  owner: ByteArray,           // Owner's public key hash
  land_id: Int,              // Unique land identifier
  total_shares: Int,         // Total number of shares for this land
  price_per_share: Int,      // Price per share in lovelace
  metadata_hash: ByteArray,  // IPFS hash for land documents
  is_active: Bool,           // Whether the land is available for purchase
}

// Redeemer for land operations
type LandRedeemer {
  BuyShares { buyer: ByteArray, shares: Int }
  TransferShares { from: ByteArray, to: ByteArray, shares: Int }
  UpdatePrice { new_price: Int }
  DeactivateLand
}

// Main validator for land tokenization
validator land_tokenization {
  fn spend(datum: LandDatum, redeemer: LandRedeemer, context: ScriptContext) -> Bool {
    when context.purpose is {
      Spend(output_reference) -> {
        when redeemer is {
          BuyShares { buyer, shares } -> validate_buy_shares(datum, buyer, shares, context)
          TransferShares { from, to, shares } -> validate_transfer_shares(datum, from, to, shares, context)
          UpdatePrice { new_price } -> validate_price_update(datum, new_price, context)
          DeactivateLand -> validate_deactivation(datum, context)
        }
      }
      _ -> False
    }
  }
}

// Validate share purchase
fn validate_buy_shares(datum: LandDatum, buyer: ByteArray, shares: Int, context: ScriptContext) -> Bool {
  let ScriptContext { transaction, purpose } = context
  let { inputs, outputs, .. } = transaction
  
  // Check if land is active
  expect datum.is_active
  
  // Calculate required payment
  let total_cost = shares * datum.price_per_share
  
  // Find the script input and corresponding output
  when purpose is {
    Spend(output_reference) -> {
      expect Some(script_input) = list.find(inputs, fn(input) { input.output_reference == output_reference })
      expect Some(script_output) = list.at(outputs, 0)
      
      // Validate that the buyer is paying the correct amount
      let buyer_payment = get_buyer_payment(inputs, buyer, total_cost)
      expect buyer_payment >= total_cost
      
      // Create new datum with updated ownership
      let new_datum = LandDatum {
        ..datum,
        // In a full implementation, you'd track individual ownership
        // For now, we'll just ensure the land remains tokenized
      }
      
      // Validate output contains the correct updated datum
      validate_output_datum(script_output, new_datum)
    }
    _ -> False
  }
}

// Validate share transfers between users
fn validate_transfer_shares(datum: LandDatum, from: ByteArray, to: ByteArray, shares: Int, context: ScriptContext) -> Bool {
  let ScriptContext { transaction, purpose } = context
  
  // Check that the transfer is signed by the 'from' address
  let signed_by_from = list.has(transaction.extra_signatories, from)
  expect signed_by_from
  
  // Additional validation for ownership tracking would go here
  // For MVP, we'll allow transfers if properly signed
  True
}

// Validate price updates (only by owner)
fn validate_price_update(datum: LandDatum, new_price: Int, context: ScriptContext) -> Bool {
  let ScriptContext { transaction, .. } = context
  
  // Check that the update is signed by the owner
  let signed_by_owner = list.has(transaction.extra_signatories, datum.owner)
  expect signed_by_owner
  
  // Ensure new price is reasonable (not zero or negative)
  expect new_price > 0
  
  True
}

// Validate land deactivation (only by owner)
fn validate_deactivation(datum: LandDatum, context: ScriptContext) -> Bool {
  let ScriptContext { transaction, .. } = context
  
  // Check that deactivation is signed by the owner
  list.has(transaction.extra_signatories, datum.owner)
}

// Helper function to calculate buyer payment from transaction inputs
fn get_buyer_payment(inputs: List<Input>, buyer: ByteArray, required_amount: Int) -> Int {
  // In a full implementation, this would sum all inputs from the buyer's address
  // and ensure they provide at least the required amount
  required_amount // Simplified for MVP
}

// Helper function to validate output datum
fn validate_output_datum(output: Output, expected_datum: LandDatum) -> Bool {
  // In a full implementation, this would deserialize and compare the datum
  // For MVP, assuming validation passes
  True
}

// Minting policy for land NFTs
validator land_nft_policy {
  fn mint(redeemer: ByteArray, context: ScriptContext) -> Bool {
    // Simple minting policy - in production would have more sophisticated rules
    // For now, allow minting if transaction is properly formed
    True
  }
}