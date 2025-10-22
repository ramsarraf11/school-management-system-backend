import { Transaction } from "sequelize";
import Organization from "../models/organization.model";
import User from "../models/user.model";
import { generateUsername, generatePassword } from "../utils/info.generation";
import bcrypt from "bcrypt";
import { Logger } from "../utils/logger";
import { Op } from "sequelize";
// import { sendEmail } from '../utils/email.service';
// import { generateOnboardingEmail } from '../templates/onboarding-email.template';

/**
 * Create a new organization and its admin user.
 * @param data - Partial organization data
 * @returns The created organization and admin credentials
 */
export const createOrganization = async (data: Partial<Organization>) => {
  const transaction = await Organization.sequelize?.transaction();
  const logger = Logger.instance();

  try {
    const organization = await Organization.create(data, { transaction });
    logger.log(`Organization created: ${organization.organizationName}`);

    const username = generateUsername(data.organizationName || "organization");
    const rawPassword = generatePassword();
    const hashedPassword = await bcrypt.hash(rawPassword, 10);

    logger.log(
      `Admin Credentials for organization ${organization.organizationName}: Username: ${username}, Password: ${rawPassword}`
    );

    await User.create(
      {
        name: data.organizationName + " Admin",
        email: data.email,
        password: hashedPassword,
        username: username,
        roleId: 2, // for school admins
        is_active: true,
        organizationId: organization.id, // Associate the admin with the organization
      },
      { transaction }
    );

    logger.log(`Admin user created for organization ID: ${organization.id}`);

    // const emailBody = generateOnboardingEmail(organization.orgName, username, rawPassword);
    // if (data.email) {
    //   await sendEmail(data.email, `Welcome to ${organization.orgName}!`, emailBody);
    // } else {
    //   throw new Error('Email is required to send onboarding email.');
    // }

    await transaction?.commit();

    // Return the organization and the raw password (optional, for admin use)
    return {
      organization,
      adminCredentials: { username, password: rawPassword },
    };
  } catch (error: any) {
    await transaction?.rollback();
    logger.error(`Error creating organization: ${error.message}`, 500, error);
    throw error;
  }
};

/**
 * Get all organizations.
 * @returns A list of all organizations
 */
export const getAllOrganizations = async () => {
  const logger = Logger.instance();
  logger.log(`Fetching all organizations......`);
  return await Organization.findAll({
    include: [User], // Include associated users
  });
};

/**
 * Get an organization by its ID.
 * @param id - Organization ID
 * @returns The organization if found
 */
export const getOrganizationById = async (id: number) => {
  const logger = Logger.instance();
  logger.log(`Fetching organization with ID: ${id}`);
  return await Organization.findByPk(id, {
    include: [User], // Include associated users
  });
};

/**
 * Update an organization by its ID.
 * @param id - Organization ID
 * @param data - Partial organization data to update
 * @returns The updated organization
 */
export const updateOrganization = async (
  id: number,
  data: Partial<Organization>
) => {
  const logger = Logger.instance();
  logger.log(`Updating organization with ID: ${id}`);
  const organization = await Organization.findByPk(id);
  if (!organization) {
    throw new Error("Organization not found");
  }
  return await organization.update(data);
};

/**
 * Delete an organization by its ID.
 * @param id - Organization ID
 * @returns The result of the deletion
 */
export const deleteOrganization = async (id: number) => {
  const logger = Logger.instance();
  logger.log(`Deleting organization with ID: ${id}`);
  const organization = await Organization.findByPk(id);
  if (!organization) {
    throw new Error("Organization not found");
  }
  return await organization.destroy();
};

/**
 * Get all users associated with a specific organization.
 * @param organizationId - Organization ID
 * @returns A list of users belonging to the organization
 */
export const getUsersByOrganization = async (organizationId: number) => {
  const logger = Logger.instance();
  logger.log(`Fetching users for organization ID: ${organizationId}`);
  return await User.findAll({
    where: { organizationId },
  });
};

/**
 * Get an organization by its email.
 * @param email - Organization email
 * @returns The organization if found
 */
export const getOrganizationByEmail = async (email: string) => {
  const logger = Logger.instance();
  logger.log(`Fetching organization with email: ${email}`);
  return await Organization.findOne({
    where: { email },
  });
};

/**
 * Search organizations by flexible parameters (case-insensitive, partial matches).
 * The user can enter one, multiple, or all parameters.
 * @param filters - Query parameters to filter by
 * @returns A list of matching organizations
 */
export const searchOrganizations = async (filters: any) => {
  const logger = Logger.instance();
  logger.log(
    `Searching organizations with filters: ${JSON.stringify(filters)}`
  );

  const whereClause: any = {};

  // Build dynamic WHERE clause
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== null && value !== "") {
      whereClause[key] = {
        // Use case-insensitive search
        [Op.iLike]: `%${value}%`,
      };
    }
  }

  // If no filters provided, throw error
  if (Object.keys(whereClause).length === 0) {
    throw new Error("At least one search parameter must be provided.");
  }

  try {
    const organizations = await Organization.findAll({
      where: whereClause,
      include: [User], // Include associated users for completeness
    });

    logger.log(
      `Found ${organizations.length} organization(s) matching filters.`
    );
    return organizations;
  } catch (error: any) {
    logger.error(`Error searching organizations: ${error.message}`, 500, error);
    throw error;
  }
};
