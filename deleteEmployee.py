import json
import boto3

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('employeeData')

def lambda_handler(event, context):
    employeeid = event['employeeid']

    response = table.delete_item(
        Key={'employeeid': employeeid}
    )

    return {
        'statusCode': 200,
        'body': json.dumps("Employee deleted successfully!")
    }