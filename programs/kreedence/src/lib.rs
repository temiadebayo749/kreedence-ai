use anchor_lang::prelude::*;

declare_id!("Kreedence1111111111111111111111111111111111");

#[program]
pub mod kreedence {
    use super::*;

    pub fn initialize_profile(ctx: Context<InitializeProfile>, professional_score: u64) -> Result<()> {
        let profile = &mut ctx.accounts.profile;
        profile.owner = ctx.accounts.user.key();
        profile.professional_score = professional_score;
        profile.loan_active = false;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeProfile<'info> {
    #[account(
        init, 
        payer = user, 
        space = 8 + 32 + 8 + 1
    )]
    pub profile: Account<'info, Profile>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[account]
pub struct Profile {
    pub owner: Pubkey,
    pub professional_score: u64,
    pub loan_active: bool,
}
