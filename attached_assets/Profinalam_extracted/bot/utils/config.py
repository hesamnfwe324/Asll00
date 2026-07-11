"""
Configuration file for Approval Monitor Bot
Add your custom tokens here
"""

CUSTOM_TOKENS = {
    "USDT": {
        "address": "0xdAC17F958D2ee523a2206206994597C13D831ec7",
        "decimals": 6,
        "price_usd": 1.0
    },
    "USDC": {
        "address": "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
        "decimals": 6,
        "price_usd": 1.0
    },
    "DAI": {
        "address": "0x6B175474E89094C44Da98b954EeB8e8B778E489",
        "decimals": 18,
        "price_usd": 1.0
    },
    "WETH": {
        "address": "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
        "decimals": 18,
        "price_usd": 2500.0
    },
    "WBTC": {
        "address": "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
        "decimals": 8,
        "price_usd": 40000.0
    },
}

# Alias for backward compatibility and orchestrator usage
POPULAR_TOKENS = CUSTOM_TOKENS

RPC_ENDPOINTS = {
    "ethereum": "https://eth.llamarpc.com",
    "bsc": "https://bsc-dataseed.binance.org/",
    "polygon": "https://polygon-rpc.com/",
    "arbitrum": "https://arb1.arbitrum.io/rpc",
}

BSC_TOKENS = {
    "USDT": {
        "address": "0x55d398326f99059fF775485246999027B3197955",
        "decimals": 18,
        "price_usd": 1.0
    },
    "USDC": {
        "address": "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
        "decimals": 18,
        "price_usd": 1.0
    },
    "BUSD": {
        "address": "0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56",
        "decimals": 18,
        "price_usd": 1.0
    },
}
