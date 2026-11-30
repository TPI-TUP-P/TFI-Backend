namespace Application.Exceptions;

public class AccountDeactivatedException()
    : BaseApplicationException("The account has been deactivated. A reactivation email has been sent.")
{
}