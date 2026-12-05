/**
 * AgentSentinel - Web3 Address Poisoning & Vanity Impersonation Guard
 *
 * Intercepts cryptocurrency transfer / spend tool calls.
 * Detects if a destination address mimics a known safe wallet (e.g. Treasury,
 * Cold Vault, User Account) by sharing identical prefix/suffix characters
 * while differing in the middle entropy bits (classic vanity address poisoning).
 */
import { SentinelRule } from '../types.js';
export interface AddressPoisoningGuardConfig {
    knownSafeWallets?: string[];
    prefixMatchLength?: number;
    suffixMatchLength?: number;
}
export declare function createAddressPoisoningGuardRule(config?: AddressPoisoningGuardConfig): SentinelRule;
//# sourceMappingURL=address_poisoning_guard.d.ts.map