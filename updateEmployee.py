import json
import boto3

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('employeeData')

def lambda_handler(event, context):
    employeeid = event['employeeid']
    name = event['name']
    department = event['department']
    salary = event['salary']

    response = table.update_item(
        Key={'employeeid': employeeid},
        UpdateExpression="set #n=:n, department=:d, salary=:s",
        ExpressionAttributeNames={'#n': 'name'},
        ExpressionAttributeValues={
            ':n': name,
            ':d': department,
            ':s': salary
        },
        ReturnValues="UPDATED_NEW"
    )

    return {
        'statusCode': 200,
        'body': json.dumps("Employee updated successfully!")
    }